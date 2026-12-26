const fs = require('fs');
const path = require('path');
const storage = require('./storage.js');
const bot = require('./bot.js');
const adminBot = require('./admin-bot.js');

const {
  loadUsers,
  saveUsers,
  loadProOrders,
  saveProOrders,
  loadProSettings,
  saveProSettings,
  linkOrderProToUser,
  findActiveProForUser,
  getWebAuthSession,
  setWebAuthSession,
  pruneExpiredWebAuthSessions,
  notifyProApproved,
  notifyProRejected,
  fetchTelegramFileBuffer,
  getBotUsername,
  getPollingStatus
} = bot;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(JSON.parse(req.body || '{}'));
    } catch {
      return Promise.resolve({});
    }
  }
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 2e6) req.destroy();
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-admin-password'
  });
  res.end(JSON.stringify(data));
}

function createOrderId() {
  return 'SC-' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 10);
}

function normalizePhoneDigits(phone) {
  return String(phone || '').replace(/[^\d]/g, '');
}

function isAdminRequest(req) {
  const supplied = req.headers['x-admin-password'] || '';
  const expected = process.env.ADMIN_PASSWORD || 'komil2011';
  return supplied === expected;
}

async function expireOverdueOrders(orders) {
  let changed = false;
  const now = Date.now();
  for (const o of orders) {
    if (o.status === 'active' && o.expiresAt && new Date(o.expiresAt).getTime() <= now) {
      o.status = 'expired';
      changed = true;
    }
  }
  if (changed) await saveProOrders(orders);
  return orders;
}

function getRequestOrigin(req) {
  const proto = req.headers['x-forwarded-proto'] || (req.headers.host && !req.headers.host.startsWith('localhost') ? 'https' : 'http');
  const host = req.headers['x-forwarded-host'] || req.headers.host || 'studentcompassuz.vercel.app';
  return (process.env.SITE_URL || '').trim().replace(/\/$/, '') || `${proto}://${host}`;
}

async function handleRequest(req, res) {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const routeOverride = urlObj.searchParams.get('__route');
  const pathname = routeOverride ? (routeOverride.startsWith('/') ? routeOverride : '/' + routeOverride) : urlObj.pathname;
  const isServerless = Boolean(process.env.VERCEL || process.env.VERCEL_ENV || process.env.AWS_LAMBDA_FUNCTION_NAME);

  // Handle CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, x-admin-password'
    });
    res.end();
    return;
  }

  // ==================== TELEGRAM WEBHOOK ENDPOINTS ====================
  if (pathname === '/api/tg-webhook/customer' && req.method === 'POST') {
    const update = await parseJsonBody(req);
    if (isServerless) {
      if (update && (update.message || update.callback_query)) {
        if (typeof bot.recordWebhookUpdate === 'function') bot.recordWebhookUpdate();
        try {
          await bot.handleUpdate(update);
        } catch (err) {
          console.error('Customer webhook error:', err.message);
        }
      }
      sendJson(res, 200, { ok: true });
      return;
    }

    sendJson(res, 200, { ok: true });
    if (update && (update.message || update.callback_query)) {
      if (typeof bot.recordWebhookUpdate === 'function') bot.recordWebhookUpdate();
      bot.handleUpdate(update).catch(err => console.error('Customer webhook error:', err.message));
    }
    return;
  }

  if (pathname === '/api/tg-webhook/admin' && req.method === 'POST') {
    const update = await parseJsonBody(req);
    if (isServerless) {
      if (update && (update.message || update.callback_query)) {
        if (typeof adminBot.recordWebhookUpdate === 'function') adminBot.recordWebhookUpdate();
        try {
          await adminBot.handleAdminUpdate(update);
        } catch (err) {
          console.error('Admin webhook error:', err.message);
        }
      }
      sendJson(res, 200, { ok: true });
      return;
    }

    sendJson(res, 200, { ok: true });
    if (update && (update.message || update.callback_query)) {
      if (typeof adminBot.recordWebhookUpdate === 'function') adminBot.recordWebhookUpdate();
      adminBot.handleAdminUpdate(update).catch(err => console.error('Admin webhook error:', err.message));
    }
    return;
  }

  if (pathname === '/api/setup-webhooks' && (req.method === 'GET' || req.method === 'POST')) {
    const baseUrl = bot.getWebhookBaseUrl(req) || getRequestOrigin(req);
    if (!baseUrl || !baseUrl.startsWith('https://')) {
      sendJson(res, 400, { success: false, error: 'HTTPS domen aniqlanmadi', baseUrl });
      return;
    }
    const customer = await bot.registerCustomerWebhook(baseUrl);
    const admin = await adminBot.registerAdminWebhook(baseUrl);
    sendJson(res, 200, {
      success: Boolean(customer.ok && (admin.ok || admin.skipped)),
      baseUrl,
      storageMode: storage.getStorageMode(),
      customer,
      admin
    });
    return;
  }

  // ==================== SEO: ROBOTS & SITEMAP ====================
  if (pathname === '/robots.txt' && req.method === 'GET') {
    const origin = getRequestOrigin(req);
    const robotsTxt = `User-agent: *\nAllow: /\nDisallow: /admin.html\nDisallow: /api/\n\nSitemap: ${origin}/sitemap.xml\n`;
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(robotsTxt);
    return;
  }

  if (pathname === '/sitemap.xml' && req.method === 'GET') {
    const origin = getRequestOrigin(req);
    const pages = [
      { loc: '/', changefreq: 'daily', priority: '1.0' },
      { loc: '/prognosis.html', changefreq: 'weekly', priority: '0.9' },
      { loc: '/universities.html', changefreq: 'weekly', priority: '0.9' },
      { loc: '/tests.html', changefreq: 'daily', priority: '0.9' },
      { loc: '/privileges.html', changefreq: 'monthly', priority: '0.8' },
      { loc: '/roadmap.html', changefreq: 'monthly', priority: '0.8' },
      { loc: '/centers.html', changefreq: 'weekly', priority: '0.8' }
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url>\n    <loc>${origin}${p.loc}</loc>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`).join('\n')}\n</urlset>\n`;
    res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
    res.end(xml);
    return;
  }

  // ==================== HEALTH CHECK ====================
  if (pathname === '/health' && req.method === 'GET') {
    const settings = await loadProSettings();
    const custStatus = getPollingStatus();
    const admStatus = adminBot.getAdminPollingStatus();
    if (isServerless) {
      custStatus.mode = 'webhook';
      admStatus.configured = Boolean(settings.adminBotToken);
      admStatus.running = Boolean(settings.adminBotToken);
      admStatus.mode = settings.adminBotToken ? 'webhook' : 'idle';
    }
    sendJson(res, 200, {
      status: 'ok',
      service: 'studentcompass',
      platform: isServerless ? 'vercel' : 'node',
      storageMode: storage.getStorageMode(),
      redisConfigured: Boolean(storage.getRedisConfig()),
      uptime: process.uptime(),
      telegramBot: custStatus,
      adminBot: admStatus
    });
    return;
  }

  // ==================== PRO PAYMENT & SETTINGS API ====================

  if (pathname === '/api/pro-settings' && req.method === 'GET') {
    const settings = await loadProSettings();
    const includeAdmin = isAdminRequest(req);
    sendJson(res, 200, {
      success: true,
      cardNumber: settings.cardNumber,
      cardHolder: settings.cardHolder,
      price: settings.price,
      storageMode: storage.getStorageMode(),
      ...(includeAdmin ? {
        adminTelegramIds: settings.adminTelegramIds,
        adminBotToken: settings.adminBotToken,
        adminBotStatus: adminBot.getAdminPollingStatus()
      } : {})
    });
    return;
  }

  if (pathname === '/api/pro-settings' && req.method === 'POST') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const body = await parseJsonBody(req);
    const prev = await loadProSettings();
    const rawAdminIds = body.adminTelegramIds !== undefined
      ? (Array.isArray(body.adminTelegramIds)
          ? body.adminTelegramIds
          : String(body.adminTelegramIds || '').split(','))
          .map(v => Number(String(v).trim()))
          .filter(Boolean)
      : prev.adminTelegramIds;

    const nextAdminBotToken = body.adminBotToken !== undefined
      ? String(body.adminBotToken || '').trim()
      : (prev.adminBotToken || '');

    if (nextAdminBotToken && nextAdminBotToken !== (prev.adminBotToken || '')) {
      const check = await adminBot.verifyToken(nextAdminBotToken);
      if (!check.ok) {
        sendJson(res, 400, { success: false, error: `Admin Bot tokeni noto'g'ri: ${check.error}` });
        return;
      }
    }

    const settings = {
      cardNumber: (body.cardNumber !== undefined ? body.cardNumber : prev.cardNumber).replace(/\s/g, ''),
      cardHolder: (body.cardHolder !== undefined ? body.cardHolder : prev.cardHolder || 'StudentCompass').trim(),
      price: Math.max(1000, Number(body.price || prev.price || 29000) || 29000),
      adminTelegramIds: Array.from(new Set(rawAdminIds)),
      adminBotToken: nextAdminBotToken
    };
    await saveProSettings(settings);

    if (nextAdminBotToken && nextAdminBotToken !== (prev.adminBotToken || '')) {
      if (isServerless) {
        const baseUrl = bot.getWebhookBaseUrl(req) || getRequestOrigin(req);
        if (baseUrl && baseUrl.startsWith('https://')) {
          await adminBot.registerAdminWebhook(baseUrl);
        }
      } else {
        await adminBot.restartAdminPolling();
      }
    }

    sendJson(res, 200, {
      success: true,
      ...settings,
      adminBotStatus: adminBot.getAdminPollingStatus()
    });
    return;
  }

  if (pathname === '/api/pro-orders' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    if (!name || normalizePhoneDigits(phone).length < 7) {
      sendJson(res, 400, { success: false, error: "Ism va to'g'ri telefon raqam kiritilishi shart" });
      return;
    }

    const settings = await loadProSettings();
    const order = {
      id: createOrderId(),
      name,
      phone,
      username: (body.username || '').replace(/^@/, '').trim(),
      telegramId: body.telegramId || null,
      telegramChatId: body.telegramId || null,
      score: Number(body.score || 0),
      subject: body.subject || 'all',
      tariff: body.tariff || '30_kun',
      amount: Number(settings.price || body.amount || 29000),
      status: 'pending',
      createdAt: new Date().toISOString(),
      proofFileId: null,
      proofType: null,
      proofReceivedAt: null,
      confirmedAt: null,
      expiresAt: null
    };

    const orders = await loadProOrders();
    orders.push(order);
    await saveProOrders(orders);

    sendJson(res, 201, {
      success: true,
      order,
      botUrl: `https://t.me/${getBotUsername()}?start=pro_${order.id}`
    });
    return;
  }

  if (pathname === '/api/pro-orders' && req.method === 'GET') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const orders = await expireOverdueOrders(await loadProOrders());
    sendJson(res, 200, { success: true, orders: orders.slice().reverse() });
    return;
  }

  if (pathname === '/api/pro-orders/status' && req.method === 'GET') {
    const id = urlObj.searchParams.get('id');
    const orders = await expireOverdueOrders(await loadProOrders());
    const order = orders.find(item => item.id === id);
    if (!order) {
      sendJson(res, 200, { success: false, order: null });
      return;
    }
    sendJson(res, 200, { success: true, order });
    return;
  }

  if (pathname === '/api/pro-orders/check-access' && req.method === 'GET') {
    const orderId = urlObj.searchParams.get('orderId') || '';
    const phone = urlObj.searchParams.get('phone') || '';
    const username = (urlObj.searchParams.get('username') || '').toLowerCase().replace(/^@/, '');
    const telegramId = Number(urlObj.searchParams.get('telegramId') || 0);

    const orders = await expireOverdueOrders(await loadProOrders());
    const users = await loadUsers();

    if (orderId) {
      const ord = orders.find(o => o.id === orderId && o.status === 'active' && (!o.expiresAt || new Date(o.expiresAt).getTime() > Date.now()));
      if (ord) {
        sendJson(res, 200, {
          active: true,
          pro: { status: 'active', orderId: ord.id, expiresAt: ord.expiresAt, activatedAt: ord.confirmedAt }
        });
        return;
      }
    }

    const matchedUser = users.find(u =>
      (telegramId && Number(u.telegramId) === telegramId) ||
      (username && (u.username || '').toLowerCase() === username) ||
      (phone && normalizePhoneDigits(u.phone) && normalizePhoneDigits(u.phone) === normalizePhoneDigits(phone))
    );

    const activePro = findActiveProForUser(
      matchedUser || { telegramId: telegramId || null, phone, username },
      orders
    );
    if (!activePro && matchedUser && matchedUser.pro && matchedUser.pro.status === 'active') {
      matchedUser.pro = null;
      await saveUsers(users);
    }
    sendJson(res, 200, { active: !!activePro, pro: activePro || null });
    return;
  }

  if (pathname === '/api/pro-orders/proof' && req.method === 'GET') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const id = urlObj.searchParams.get('id');
    const orders = await loadProOrders();
    const order = orders.find(item => item.id === id);
    if (!order || !order.proofFileId) {
      sendJson(res, 404, { success: false, error: 'Chek fayli topilmadi' });
      return;
    }
    const fileData = await fetchTelegramFileBuffer(order.proofFileId);
    if (!fileData) {
      sendJson(res, 502, { success: false, error: 'Telegram serveridan chekni yuklab bo\'lmadi' });
      return;
    }
    const ext = path.extname(fileData.filePath || '').toLowerCase();
    const mime = MIME_TYPES[ext] || fileData.contentType || 'image/jpeg';
    res.writeHead(200, {
      'Content-Type': mime,
      'Content-Length': fileData.buffer.length,
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'private, max-age=60'
    });
    res.end(fileData.buffer);
    return;
  }

  if (pathname === '/api/pro-orders/confirm' && req.method === 'POST') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const body = await parseJsonBody(req);
    const orders = await loadProOrders();
    const order = orders.find(item => item.id === body.id);
    if (!order) {
      sendJson(res, 404, { success: false, error: 'Buyurtma topilmadi' });
      return;
    }

    const days = Math.max(1, Number(body.days || 30));
    const baseTime = (order.status === 'active' && order.expiresAt && new Date(order.expiresAt).getTime() > Date.now())
      ? new Date(order.expiresAt).getTime()
      : Date.now();
    const expiresAt = new Date(baseTime + days * 24 * 60 * 60 * 1000).toISOString();

    order.status = 'active';
    order.confirmedAt = order.confirmedAt || new Date().toISOString();
    order.expiresAt = expiresAt;
    await saveProOrders(orders);

    const linkedUser = await linkOrderProToUser(order, days);
    await notifyProApproved(order);

    sendJson(res, 200, { success: true, order, linkedUser: !!linkedUser });
    return;
  }

  if (pathname === '/api/pro-orders/reject' && req.method === 'POST') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const body = await parseJsonBody(req);
    const orders = await loadProOrders();
    const order = orders.find(item => item.id === body.id);
    if (!order) {
      sendJson(res, 404, { success: false, error: 'Buyurtma topilmadi' });
      return;
    }
    order.status = 'rejected';
    order.rejectedAt = new Date().toISOString();
    order.rejectReason = body.reason || 'Chek tasdiqlanmadi';
    await saveProOrders(orders);

    await notifyProRejected(order, order.rejectReason);
    sendJson(res, 200, { success: true, order });
    return;
  }

  if (pathname === '/api/pro-orders/manual' && req.method === 'POST') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const body = await parseJsonBody(req);
    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    const username = (body.username || '').replace(/^@/, '').trim();
    const telegramId = body.telegramId ? Number(body.telegramId) : null;
    if (!name || (!phone && !username && !telegramId)) {
      sendJson(res, 400, { success: false, error: "Ism va telefon yoki Telegram username kiritilishi shart" });
      return;
    }

    const settings = await loadProSettings();
    const days = Math.max(1, Number(body.days || 30));
    const activateNow = body.activateNow !== false;
    const nowIso = new Date().toISOString();
    const expiresAt = activateNow ? new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString() : null;

    const order = {
      id: createOrderId(),
      name,
      phone: phone || (username ? `@${username}` : `TG:${telegramId}`),
      username,
      telegramId,
      telegramChatId: telegramId,
      telegramUsername: username,
      score: Number(body.score || 0),
      subject: body.subject || 'all',
      tariff: `${days}_kun`,
      amount: Number(body.amount || settings.price || 29000),
      status: activateNow ? 'active' : 'checking',
      createdAt: body.createdAt || nowIso,
      proofFileId: null,
      proofType: null,
      proofReceivedAt: nowIso,
      confirmedAt: activateNow ? nowIso : null,
      expiresAt,
      manualAdded: true
    };

    const orders = await loadProOrders();
    orders.push(order);
    await saveProOrders(orders);

    let linkedUser = null;
    if (activateNow) {
      linkedUser = await linkOrderProToUser(order, days);
    }

    sendJson(res, 201, { success: true, order, linkedUser: !!linkedUser });
    return;
  }

  if (pathname === '/api/pro-orders/import' && req.method === 'POST') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const body = await parseJsonBody(req);
    const incomingOrders = Array.isArray(body.orders) ? body.orders : [];
    const incomingUsers = Array.isArray(body.users) ? body.users : [];

    const existingOrders = await loadProOrders();
    const orderIds = new Set(existingOrders.map(o => o.id));
    let addedOrders = 0;
    for (const ord of incomingOrders) {
      if (ord && ord.id && !orderIds.has(ord.id)) {
        existingOrders.push(ord);
        orderIds.add(ord.id);
        addedOrders++;
      }
    }
    if (addedOrders > 0) await saveProOrders(existingOrders);

    const existingUsers = await loadUsers();
    const userKeys = new Set(existingUsers.map(u => String(u.telegramId || u.id || u.username || '')));
    let addedUsers = 0;
    for (const usr of incomingUsers) {
      const k = String((usr && (usr.telegramId || usr.id || usr.username)) || '');
      if (usr && k && !userKeys.has(k)) {
        existingUsers.push(usr);
        userKeys.add(k);
        addedUsers++;
      }
    }
    if (addedUsers > 0) await saveUsers(existingUsers);

    sendJson(res, 200, {
      success: true,
      addedOrders,
      addedUsers,
      totalOrders: existingOrders.length,
      totalUsers: existingUsers.length
    });
    return;
  }

  if (pathname === '/api/pro-orders/revoke' && req.method === 'POST') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const body = await parseJsonBody(req);
    const orders = await loadProOrders();
    const order = orders.find(item => item.id === body.id);
    if (!order) {
      sendJson(res, 404, { success: false, error: 'Buyurtma topilmadi' });
      return;
    }
    order.status = 'revoked';
    order.revokedAt = new Date().toISOString();
    await saveProOrders(orders);

    const users = await loadUsers();
    let changed = false;
    for (const u of users) {
      if (u.pro && u.pro.orderId === order.id) {
        u.pro = null;
        changed = true;
      }
    }
    if (changed) await saveUsers(users);

    sendJson(res, 200, { success: true, order });
    return;
  }

  // ==================== LEADS (TRIAL LESSONS & PARTNERSHIP) ====================

  if (pathname === '/api/leads' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const type = ['trial_lesson', 'partnership', 'univ_apply'].includes(body.type)
      ? body.type
      : 'trial_lesson';
    const name = String(body.name || '').trim();
    const org = String(body.org || '').trim();
    const phone = String(body.phone || '').trim();
    const targetId = String(body.targetId || '').trim();
    const targetName = String(body.targetName || '').trim();
    const subject = String(body.subject || '').trim();
    const packageName = String(body.packageName || '').trim();

    if ((!name && !org) || normalizePhoneDigits(phone).length < 7) {
      sendJson(res, 400, { success: false, error: "Ism (yoki tashkilot nomi) va to'g'ri telefon raqami kiritilishi shart" });
      return;
    }

    const lead = {
      id: 'LD-' + Date.now().toString().slice(-7) + Math.floor(Math.random() * 10),
      type,
      name,
      org,
      phone,
      targetId,
      targetName,
      subject,
      packageName,
      status: 'new',
      createdAt: new Date().toISOString()
    };

    const leads = await storage.loadLeads();
    leads.push(lead);
    await storage.saveLeads(leads);

    let notifyResult = { sentCount: 0, configured: false };
    try {
      notifyResult = await adminBot.notifyAdminsNewLead(lead);
    } catch (err) {
      console.error('Lead Telegram notification error:', err.message);
    }

    sendJson(res, 201, {
      success: true,
      lead,
      telegramNotified: notifyResult.sentCount > 0
    });
    return;
  }

  if (pathname === '/api/leads' && req.method === 'GET') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const leads = await storage.loadLeads();
    sendJson(res, 200, { success: true, leads: leads.slice().reverse() });
    return;
  }

  if (pathname === '/api/leads/status' && req.method === 'POST') {
    if (!isAdminRequest(req)) {
      sendJson(res, 401, { success: false, error: 'Admin paroli kerak' });
      return;
    }
    const body = await parseJsonBody(req);
    const leads = await storage.loadLeads();
    const lead = leads.find(item => item.id === body.id);
    if (!lead) {
      sendJson(res, 404, { success: false, error: 'Ariza topilmadi' });
      return;
    }
    lead.status = ['new', 'contacted', 'archived'].includes(body.status) ? body.status : 'contacted';
    lead.updatedAt = new Date().toISOString();
    await storage.saveLeads(leads);
    sendJson(res, 200, { success: true, lead });
    return;
  }

  // ==================== TELEGRAM AUTH & USERS ====================

  if (pathname === '/api/create-telegram-session' && req.method === 'GET') {
    pruneExpiredWebAuthSessions();
    const token = 'auth_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
    await setWebAuthSession(token, { status: 'pending', createdAt: Date.now() });
    sendJson(res, 200, {
      success: true,
      token: token,
      botUrl: `https://t.me/${getBotUsername()}?start=${token}`
    });
    return;
  }

  if (pathname === '/api/check-telegram-session' && req.method === 'GET') {
    const token = urlObj.searchParams.get('token');
    const session = await getWebAuthSession(token);
    if (!session) {
      sendJson(res, 200, { authenticated: false, message: 'Session expired or not found' });
      return;
    }
    if (session.status === 'approved') {
      const freshPro = findActiveProForUser(session.user, await loadProOrders());
      const userOut = { ...session.user, pro: freshPro || session.user.pro || null };
      sendJson(res, 200, { authenticated: true, user: userOut });
      return;
    }
    sendJson(res, 200, { authenticated: false, status: 'pending' });
    return;
  }

  if (pathname === '/api/login' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const inputLogin = (body.username || '').trim().toLowerCase();
    const inputPass = body.password || '';

    if (!inputLogin || !inputPass) {
      sendJson(res, 400, { success: false, error: 'Login va parol kiritilishi shart' });
      return;
    }

    const cleanInput = inputLogin.replace(/^@/, '');
    const cleanPhone = normalizePhoneDigits(inputLogin);

    const users = await loadUsers();
    const user = users.find(u => {
      const uUsername = (u.username || '').toLowerCase();
      const uPhone = normalizePhoneDigits(u.phone);
      return uUsername === cleanInput || (cleanPhone && (uPhone === cleanPhone || uPhone.endsWith(cleanPhone)));
    });

    if (!user) {
      sendJson(res, 404, { success: false, error: `"${inputLogin}" topilmadi! Iltimos, Telegram orqali yoki saytda ro'yxatdan o'ting.` });
      return;
    }

    if (user.password !== inputPass) {
      sendJson(res, 401, { success: false, error: "Kiritilgan parol noto'g'ri!" });
      return;
    }

    const activePro = findActiveProForUser(user, await loadProOrders());
    sendJson(res, 200, {
      success: true,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        phone: user.phone,
        telegramId: user.telegramId || null,
        region: user.region || '',
        targetDirection: user.targetDirection || '',
        registeredAt: user.registeredAt,
        pro: activePro || user.pro || null
      }
    });
    return;
  }

  if (pathname === '/api/register' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const { name, username, password, phone, region, targetDirection } = body;

    if (!name || !username || !password) {
      sendJson(res, 400, { success: false, error: "Barcha maydonlarni to'ldiring" });
      return;
    }

    const cleanUser = username.trim().toLowerCase().replace(/^@/, '');
    const users = await loadUsers();

    if (users.some(u => (u.username || '').toLowerCase() === cleanUser)) {
      sendJson(res, 409, { success: false, error: `"${cleanUser}" logini allaqachon band!` });
      return;
    }

    const newUser = {
      id: `web_${Date.now()}`,
      name: name.trim(),
      username: cleanUser,
      password: password,
      phone: phone || '',
      region: region || '',
      targetDirection: targetDirection || '',
      registeredAt: new Date().toISOString(),
      source: 'website'
    };

    const activePro = findActiveProForUser(newUser, await loadProOrders());
    if (activePro) newUser.pro = activePro;

    users.push(newUser);
    await saveUsers(users);

    sendJson(res, 201, {
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        username: newUser.username,
        phone: newUser.phone,
        region: newUser.region,
        targetDirection: newUser.targetDirection,
        registeredAt: newUser.registeredAt,
        pro: newUser.pro || null
      }
    });
    return;
  }

  // ==================== AI CHAT ASSISTANT API ====================
  if (pathname === '/api/ai-chat' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const message = body.message || '';
    const currentScore = body.currentScore || 145.5;

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const { UNIVERSITIES_DATABASE } = require('./js/universities.js');
        const dbSummary = (UNIVERSITIES_DATABASE || []).map(u =>
          `${u.shortName} (${u.name}, ${u.region}, ${u.type}): Grant=${u.grantScore}, Kontrakt=${u.contractScore}, Narx=${u.avgContractCost}${u.distanceAvailable ? `, Masofaviy=${u.distanceScore} (${u.distanceCost})` : ''}`
        ).join('\n');

        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`;
        const systemInstruction = `Siz StudentCompass platformasining Compass AI qabul maslahatchisisiz (hozir 2026-yil dekabr, 2027/2028-o'quv yili qabuliga tayyorgarlik). FAQAT quyidagi 33 ta OTMning 2026-yilgi real o'tish ballari va kontrakt narxlariga tayanib aniq javob bering:\n${dbSummary}`;

        const gRes = await fetch(geminiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemInstruction}\nAbituriyent balli: ${currentScore}\nSavol: ${message}` }] }]
          })
        });

        if (gRes.ok) {
          const gData = await gRes.json();
          const reply = gData.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            sendJson(res, 200, { success: true, reply });
            return;
          }
        }
      } catch (err) {
        console.warn('Gemini API call failed, falling back to local reasoning:', err.message);
      }
    }

    sendJson(res, 200, { success: true, fallbackToLocal: true });
    return;
  }

  // ==================== STATIC FILE SERVING ====================

  let reqPath = decodeURI(pathname);
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  const filePath = path.join(__dirname, reqPath);
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Access Denied');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      if (!path.extname(filePath)) {
        const htmlPath = filePath + '.html';
        if (fs.existsSync(htmlPath)) {
          serveFile(htmlPath, res);
          return;
        }
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    serveFile(filePath, res);
  });
}

function serveFile(filePath, res) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Internal Server Error');
      return;
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  });
}

handleRequest.handleRequest = handleRequest;
module.exports = handleRequest;
