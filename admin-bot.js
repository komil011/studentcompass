/**
 * StudentCompass — Dedicated Owner/Admin Payment Approval Telegram Bot
 * Receives PRO payment receipts (photos & PDFs) forwarded via multipart FormData,
 * enforces strict owner-only access, and syncs approvals/rejections back to @studentcompass_bot.
 */

const path = require('path');
const storage = require('./storage.js');

const DEFAULT_ADMIN_IDS = [8910938102, 8650751887];
const DEFAULT_PUBLIC_SITE_URL = 'https://studentcompassuz.vercel.app';

let isPolling = false;
let lastUpdateId = 0;
let activeAbortController = null;
let adminBotUsernameCache = null;

const adminPollingStatus = {
  configured: false,
  running: false,
  botUsername: null,
  startedAt: null,
  lastPollAt: null,
  lastError: null,
  updatesProcessed: 0
};

async function loadSettings() {
  const s = await storage.loadProSettingsRaw();
  const rawIds = Array.isArray(s.adminTelegramIds)
    ? s.adminTelegramIds
    : String(s.adminTelegramIds || '')
        .split(',')
        .map(v => Number(v.trim()))
        .filter(Boolean);

  return {
    adminBotToken: (process.env.ADMIN_BOT_TOKEN || s.adminBotToken || '').trim(),
    adminTelegramIds: rawIds,
    price: Number(s.price || 29000) || 29000
  };
}

async function getAdminBotToken() {
  const s = await loadSettings();
  return s.adminBotToken;
}

async function hasAdminBotConfigured() {
  return Boolean(await getAdminBotToken());
}

async function getAdminIds() {
  const envIds = (process.env.ADMIN_TELEGRAM_IDS || '')
    .split(',')
    .map(id => Number(id.trim()))
    .filter(Boolean);
  const s = await loadSettings();
  const settingsIds = s.adminTelegramIds || [];
  const combined = Array.from(new Set([...envIds, ...settingsIds]));
  return combined.length ? combined : DEFAULT_ADMIN_IDS;
}

async function isAuthorizedAdmin(userId) {
  const ids = await getAdminIds();
  return ids.includes(Number(userId));
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return str.toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatMoney(amount) {
  return Number(amount || 29000).toLocaleString('uz-UZ') + " so'm";
}

async function callAdminBot(method, payload = {}, isFormData = false, tokenOverride = null) {
  const token = tokenOverride || await getAdminBotToken();
  if (!token) return { ok: false, error: 'ADMIN_BOT_TOKEN not configured' };

  try {
    const fetchOpts = isFormData
      ? { method: 'POST', body: payload }
      : {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        };
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, fetchOpts);
    const data = await res.json();
    if (!res.ok || !data.ok) {
      console.error(`AdminBot API rejected ${method}: HTTP ${res.status}; ${data.description || 'unknown error'}`);
    }
    return data;
  } catch (err) {
    console.error(`AdminBot API error (${method}):`, err.message);
    return { ok: false, error: err.message };
  }
}

async function sendAdminMessage(chatId, text, extra = {}) {
  return await callAdminBot('sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: 'HTML',
    ...extra
  });
}

function buildOrderCaption(order) {
  const tgId = order.telegramChatId || order.telegramId || '';
  const tgLabel = [
    order.telegramUsername ? '@' + escapeHtml(order.telegramUsername) : '',
    tgId ? `ID: <code>${tgId}</code>` : ''
  ].filter(Boolean).join(' • ') || 'Saytdan';

  return (
    `💳 <b>Yangi PRO to'lov cheki!</b>\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
    `👤 Mijoz: <b>${escapeHtml(order.name || '-')}</b>\n` +
    `📱 Telefon: <code>${escapeHtml(order.phone || '-')}</code>\n` +
    `💰 Summa: <b>${formatMoney(order.amount)}</b>\n` +
    `🎯 Ball: <b>${escapeHtml(order.score || '-')}</b>\n` +
    `🔗 Telegram: ${tgLabel}\n` +
    `━━━━━━━━━━━━━━━━━━━━`
  );
}

async function reconstructOrderFromMessage(orderId, msg, usersList) {
  const raw = (msg && (msg.caption || msg.text)) || '';
  const grab = (re) => {
    const m = raw.match(re);
    return m && m[1] ? m[1].trim() : '';
  };
  const name = grab(/Mijoz:\s*([^\n]+)/i) || 'Abituriyent';
  const phone = grab(/Telefon:\s*([^\n]+)/i) || '-';
  const sumRaw = grab(/Summa:\s*([^\n]+)/i).replace(/[^\d]/g, '');
  const scoreRaw = grab(/Ball:\s*([^\n]+)/i);
  const unameRaw = grab(/@([a-zA-Z0-9_]{3,})/);
  const idMatch = raw.match(/(?:ID|TG):\s*(\d{5,})/);
  let tgId = idMatch ? Number(idMatch[1]) : null;

  const users = Array.isArray(usersList) ? usersList : await storage.loadUsers();
  if (!tgId && (unameRaw || phone !== '-')) {
    const pDigits = String(phone).replace(/[^\d]/g, '');
    const u = users.find(usr =>
      (unameRaw && usr.username && usr.username.toLowerCase() === unameRaw.toLowerCase()) ||
      (pDigits.length >= 7 && String(usr.phone || '').replace(/[^\d]/g, '').endsWith(pDigits))
    );
    if (u && u.telegramId) tgId = Number(u.telegramId);
  }

  let proofFileId = null;
  let proofType = null;
  if (msg && Array.isArray(msg.photo) && msg.photo.length) {
    proofFileId = msg.photo[msg.photo.length - 1].file_id;
    proofType = 'photo';
  } else if (msg && msg.document && msg.document.file_id) {
    proofFileId = msg.document.file_id;
    proofType = 'document';
  }

  const settings = await loadSettings();
  return {
    id: orderId,
    name,
    phone,
    username: unameRaw || '',
    telegramId: tgId,
    telegramChatId: tgId,
    telegramUsername: unameRaw || '',
    score: Number(scoreRaw) || 0,
    subject: 'all',
    tariff: '30_kun',
    amount: Number(sumRaw) || settings.price || 29000,
    status: 'checking',
    createdAt: new Date().toISOString(),
    proofFileId,
    proofType,
    proofReceivedAt: new Date().toISOString(),
    confirmedAt: null,
    expiresAt: null,
    reconstructed: true
  };
}

function buildOrderActionMarkup(orderId) {
  return {
    inline_keyboard: [
      [
        { text: '✅ Tasdiqlash (30 kun)', callback_data: `pro_confirm:${orderId}:30` },
        { text: '🎁 90 kun', callback_data: `pro_confirm:${orderId}:90` }
      ],
      [
        { text: '❌ Rad etish', callback_data: `pro_reject:${orderId}` }
      ]
    ]
  };
}

/**
 * Forward payment receipt from Customer Bot to Admin Bot using multipart FormData upload
 * (Telegram file_ids cannot be shared across different bots, so we upload raw bytes directly).
 */
async function forwardOrderProofToAdmins(order, fileData = null) {
  if (!(await hasAdminBotConfigured())) return false;
  const adminIds = await getAdminIds();
  if (!adminIds.length) return false;

  const caption = buildOrderCaption(order);
  const replyMarkup = buildOrderActionMarkup(order.id);
  let sentCount = 0;

  for (const adminId of adminIds) {
    if (fileData && fileData.buffer) {
      const form = new FormData();
      form.append('chat_id', String(adminId));
      form.append('caption', caption);
      form.append('parse_mode', 'HTML');
      form.append('reply_markup', JSON.stringify(replyMarkup));

      const filename = path.basename(fileData.filePath || (order.proofType === 'document' ? 'chek.pdf' : 'chek.jpg'));
      const mime = fileData.contentType || (order.proofType === 'document' ? 'application/pdf' : 'image/jpeg');
      const blob = new Blob([fileData.buffer], { type: mime });

      if (order.proofType === 'document') {
        form.append('document', blob, filename);
        const res = await callAdminBot('sendDocument', form, true);
        if (res.ok) sentCount++;
      } else {
        form.append('photo', blob, filename);
        const res = await callAdminBot('sendPhoto', form, true);
        if (res.ok) sentCount++;
      }
    } else {
      const res = await sendAdminMessage(adminId, caption + `\n\n⚠️ <i>Chek faylini yuklab bo'lmadi, admin paneldan ko'ring.</i>`, {
        reply_markup: replyMarkup
      });
      if (res.ok) sentCount++;
    }
  }

  return sentCount > 0;
}

function buildLeadMessage(lead) {
  const isTrial = lead.type === 'trial_lesson';
  const isPartner = lead.type === 'partnership';
  const header = isTrial
    ? '🎓 <b>Yangi Bepul Sinov Darsi Arizasi!</b>'
    : (isPartner ? '🤝 <b>Yangi Hamkorlik So\'rovi!</b>' : '🏛️ <b>Yangi OTM Qabul Arizasi!</b>');

  const lines = [
    header,
    `━━━━━━━━━━━━━━━━━━━━`,
    `🆔 Ariza: <code>${escapeHtml(lead.id)}</code>`
  ];

  if (lead.org) {
    lines.push(`🏢 Tashkilot: <b>${escapeHtml(lead.org)}</b>`);
  }
  if (lead.targetName) {
    lines.push(`${isTrial ? '🏫 Markaz' : '🏛️ OTM'}: <b>${escapeHtml(lead.targetName)}</b>`);
  }
  if (lead.name) {
    lines.push(`👤 Ism: <b>${escapeHtml(lead.name)}</b>`);
  }
  lines.push(`📞 Telefon: <code>${escapeHtml(lead.phone)}</code>`);
  if (lead.subject) {
    lines.push(`📚 Fan / Yo'nalish: <b>${escapeHtml(lead.subject)}</b>`);
  }
  if (lead.packageName) {
    lines.push(`📦 Paket: <b>${escapeHtml(lead.packageName)}</b>`);
  }
  lines.push(`📌 Holati: ${lead.status === 'contacted' ? '✅ Bog\'lanildi' : '🆕 Yangi'}`);
  return lines.join('\n');
}

async function notifyAdminsNewLead(lead) {
  if (!(await hasAdminBotConfigured())) return { sentCount: 0, configured: false };
  const adminIds = await getAdminIds();
  const text = buildLeadMessage(lead);
  const replyMarkup = {
    inline_keyboard: [[
      { text: "✅ Bog'lanildi deb belgilash", callback_data: `lead_done:${lead.id}` }
    ]]
  };

  let sentCount = 0;
  for (const adminId of adminIds) {
    const res = await sendAdminMessage(adminId, text, { reply_markup: replyMarkup });
    if (res && res.ok) sentCount++;
  }
  return { sentCount, configured: true };
}

async function sendAdminDashboard(chatId) {
  const orders = await storage.loadProOrders();
  const users = await storage.loadUsers();
  const checking = orders.filter(o => o.status === 'checking').length;
  const pending = orders.filter(o => o.status === 'pending').length;
  const active = orders.filter(o => o.status === 'active' && (!o.expiresAt || new Date(o.expiresAt).getTime() > Date.now())).length;
  const totalRevenue = orders
    .filter(o => o.status === 'active')
    .reduce((sum, o) => sum + (Number(o.amount) || 29000), 0);

  const siteUrl = (process.env.SITE_URL || DEFAULT_PUBLIC_SITE_URL).trim().replace(/\/$/, '');

  const text =
    `🛡️ <b>StudentCompass — Admin To'lov Boshqaruvi</b>\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `👥 Jami foydalanuvchilar: <b>${users.length} ta</b>\n` +
    `🔎 Tekshiruvdagi cheklar: <b>${checking} ta</b>\n` +
    `⏳ Chek kutayotganlar: <b>${pending} ta</b>\n` +
    `✅ Faol PRO obunalar: <b>${active} ta</b>\n` +
    `💰 Tasdiqlangan tushum: <b>${formatMoney(totalRevenue)}</b>\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `Yangi chek yuborilishi bilan shu chatga avtomatik tushadi.`;

  await sendAdminMessage(chatId, text, {
    reply_markup: {
      inline_keyboard: [
        [{ text: `🔎 Tekshiruvdagi cheklar (${checking})`, callback_data: 'adm_pending' }],
        [{ text: `⏳ Kutilayotgan buyurtmalar (${pending})`, callback_data: 'adm_waiting' }],
        [
          { text: '🔄 Yangilash', callback_data: 'adm_refresh' },
          { text: '🌐 Sayt Admin Paneli', url: `${siteUrl}/admin.html` }
        ]
      ]
    }
  });
}

async function sendCheckingOrdersToAdmin(chatId) {
  const orders = await storage.loadProOrders();
  const checkingOrders = orders.filter(o => o.status === 'checking');
  if (!checkingOrders.length) {
    await sendAdminMessage(chatId, `✅ Hozircha tekshiruvda turgan yangi chek yo'q.`);
    return;
  }

  const customerBot = require('./bot.js');
  for (const order of checkingOrders.slice(-10)) {
    let fileData = null;
    if (order.proofFileId && typeof customerBot.fetchTelegramFileBuffer === 'function') {
      fileData = await customerBot.fetchTelegramFileBuffer(order.proofFileId);
    }
    const caption = buildOrderCaption(order);
    const replyMarkup = buildOrderActionMarkup(order.id);
    if (fileData && fileData.buffer) {
      const form = new FormData();
      form.append('chat_id', String(chatId));
      form.append('caption', caption);
      form.append('parse_mode', 'HTML');
      form.append('reply_markup', JSON.stringify(replyMarkup));
      const filename = path.basename(fileData.filePath || (order.proofType === 'document' ? 'chek.pdf' : 'chek.jpg'));
      const mime = fileData.contentType || (order.proofType === 'document' ? 'application/pdf' : 'image/jpeg');
      const blob = new Blob([fileData.buffer], { type: mime });
      if (order.proofType === 'document') {
        form.append('document', blob, filename);
        await callAdminBot('sendDocument', form, true);
      } else {
        form.append('photo', blob, filename);
        await callAdminBot('sendPhoto', form, true);
      }
    } else {
      await sendAdminMessage(chatId, caption, { reply_markup: replyMarkup });
    }
  }
}

async function handleAdminUpdate(update) {
  if (update.callback_query) {
    const cb = update.callback_query;
    const userId = cb.from.id;
    const chatId = cb.message.chat.id;
    const action = cb.data || '';

    if (!(await isAuthorizedAdmin(userId))) {
      await callAdminBot('answerCallbackQuery', {
        callback_query_id: cb.id,
        text: '⛔ Bu bot faqat egasi (administrator) uchun!',
        show_alert: true
      });
      return;
    }

    if (action === 'adm_refresh') {
      await callAdminBot('answerCallbackQuery', { callback_query_id: cb.id, text: 'Yangilandi' });
      await sendAdminDashboard(chatId);
      return;
    }

    if (action === 'adm_pending') {
      await callAdminBot('answerCallbackQuery', { callback_query_id: cb.id });
      await sendCheckingOrdersToAdmin(chatId);
      return;
    }

    if (action === 'adm_waiting') {
      await callAdminBot('answerCallbackQuery', { callback_query_id: cb.id });
      const waiting = (await storage.loadProOrders()).filter(o => o.status === 'pending').slice(-10);
      if (!waiting.length) {
        await sendAdminMessage(chatId, `⏳ Hozircha chek kutilayotgan buyurtma yo'q.`);
        return;
      }
      const listText = waiting.map(o =>
        `🆔 <code>${escapeHtml(o.id)}</code> — <b>${escapeHtml(o.name)}</b> (<code>${escapeHtml(o.phone)}</code>) • ${formatMoney(o.amount)}`
      ).join('\n');
      await sendAdminMessage(chatId, `⏳ <b>Chek yuborilishi kutilayotgan buyurtmalar:</b>\n\n${listText}`);
      return;
    }

    if (action.startsWith('lead_done:')) {
      const leadId = action.split(':')[1];
      const leads = await storage.loadLeads();
      const lead = leads.find(item => item.id === leadId);
      if (lead) {
        lead.status = 'contacted';
        lead.contactedAt = new Date().toISOString();
        lead.contactedBy = userId;
        await storage.saveLeads(leads);
      }
      await callAdminBot('answerCallbackQuery', {
        callback_query_id: cb.id,
        text: lead ? `✅ ${lead.id} — bog'lanildi deb belgilandi` : 'Ariza bazada topilmadi',
        show_alert: false
      });
      if (lead) {
        await callAdminBot('editMessageText', {
          chat_id: chatId,
          message_id: cb.message.message_id,
          text: buildLeadMessage(lead),
          parse_mode: 'HTML'
        });
      }
      return;
    }

    if (action.startsWith('pro_confirm:') || action.startsWith('pro_reject:')) {
      const parts = action.split(':');
      const orderId = parts[1];
      const orders = await storage.loadProOrders();
      let order = orders.find(item => item.id === orderId);
      if (!order) {
        order = await reconstructOrderFromMessage(orderId, cb.message, await storage.loadUsers());
        orders.push(order);
      }

      const customerBot = require('./bot.js');

      if (action.startsWith('pro_confirm:')) {
        const days = Math.max(1, Number(parts[2] || 30));
        const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
        order.status = 'active';
        order.confirmedAt = new Date().toISOString();
        order.expiresAt = expiresAt;
        order.confirmedBy = userId;
        await storage.saveProOrders(orders);

        if (typeof customerBot.linkOrderProToUser === 'function') {
          await customerBot.linkOrderProToUser(order, days);
        }

        await callAdminBot('answerCallbackQuery', {
          callback_query_id: cb.id,
          text: `✅ ${order.id} tasdiqlandi (${days} kun)!`,
          show_alert: true
        });

        const newText =
          `✅ <b>Compass PRO TASDIQLANDI</b>\n\n` +
          `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
          `👤 Mijoz: ${escapeHtml(order.name)} (${escapeHtml(order.phone)})\n` +
          `📅 Muddat: ${days} kun (${new Date(expiresAt).toLocaleDateString('uz-UZ')} gacha)`;

        if (cb.message.photo || cb.message.document) {
          await callAdminBot('editMessageCaption', {
            chat_id: chatId,
            message_id: cb.message.message_id,
            caption: newText,
            parse_mode: 'HTML'
          });
        } else {
          await callAdminBot('editMessageText', {
            chat_id: chatId,
            message_id: cb.message.message_id,
            text: newText,
            parse_mode: 'HTML'
          });
        }

        if (typeof customerBot.notifyProApproved === 'function') {
          await customerBot.notifyProApproved(order);
        }
      } else {
        order.status = 'rejected';
        order.rejectedAt = new Date().toISOString();
        order.rejectedBy = userId;
        order.rejectReason = order.rejectReason || 'Chek tasdiqlanmadi';
        await storage.saveProOrders(orders);

        await callAdminBot('answerCallbackQuery', {
          callback_query_id: cb.id,
          text: `❌ ${order.id} rad etildi`,
          show_alert: true
        });

        const rejText =
          `❌ <b>Chek RAD ETILDI</b>\n\n` +
          `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
          `👤 Mijoz: ${escapeHtml(order.name)}`;

        if (cb.message.photo || cb.message.document) {
          await callAdminBot('editMessageCaption', {
            chat_id: chatId,
            message_id: cb.message.message_id,
            caption: rejText,
            parse_mode: 'HTML'
          });
        } else {
          await callAdminBot('editMessageText', {
            chat_id: chatId,
            message_id: cb.message.message_id,
            text: rejText,
            parse_mode: 'HTML'
          });
        }

        if (typeof customerBot.notifyProRejected === 'function') {
          await customerBot.notifyProRejected(order, order.rejectReason);
        }
      }
      return;
    }
    return;
  }

  const message = update.message;
  if (!message || !message.from) return;

  const userId = message.from.id;
  const chatId = message.chat.id;
  const text = (message.text || '').trim();

  if (text === '/myid') {
    await sendAdminMessage(chatId, `🆔 Sizning Telegram ID raqamingiz: <code>${userId}</code>`);
    return;
  }

  if (!(await isAuthorizedAdmin(userId))) {
    await sendAdminMessage(
      chatId,
      `⛔ <b>Ruxsat yo'q.</b>\n\nBu bot shaxsiy — faqat StudentCompass egasiga to'lov cheklarini tasdiqlash uchun mo'ljallangan.\n\n<i>Sizning ID:</i> <code>${userId}</code>`
    );
    return;
  }

  if (text === '/pending') {
    await sendCheckingOrdersToAdmin(chatId);
    return;
  }

  await sendAdminDashboard(chatId);
}

async function verifyToken(token) {
  const me = await callAdminBot('getMe', {}, false, token);
  if (!me.ok || !me.result) {
    return { ok: false, error: me.description || me.error || 'Token yaroqsiz' };
  }
  return { ok: true, username: me.result.username, id: me.result.id };
}

function getWebhookBaseUrl(req = null) {
  const hostHeader = req && (req.headers['x-forwarded-host'] || req.headers.host);
  const raw = (
    process.env.SITE_URL ||
    process.env.WEBHOOK_BASE_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    process.env.KOYEB_PUBLIC_DOMAIN ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    hostHeader ||
    ''
  ).trim();
  if (!raw) return null;
  const candidate = raw.startsWith('http') ? raw : `https://${raw}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' || !parsed.hostname || parsed.hostname === 'localhost') return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

async function registerAdminWebhook(baseUrl) {
  const token = await getAdminBotToken();
  if (!token) return { ok: false, skipped: true, reason: 'ADMIN_BOT_TOKEN not configured' };
  const hookUrl = `${baseUrl.replace(/\/$/, '')}/api/tg-webhook/admin`;
  const me = await callAdminBot('getMe', {}, false, token);
  if (me.ok && me.result && me.result.username) {
    adminBotUsernameCache = me.result.username;
    adminPollingStatus.botUsername = adminBotUsernameCache;
  }
  await callAdminBot('setMyCommands', {
    commands: [
      { command: 'start', description: 'Admin panel va statistika' },
      { command: 'pending', description: 'Tekshiruvdagi cheklar' },
      { command: 'myid', description: 'Telegram ID ni bilish' }
    ]
  }, false, token);
  const res = await callAdminBot('setWebhook', { url: hookUrl }, false, token);
  if (res.ok) {
    adminPollingStatus.configured = true;
    adminPollingStatus.running = true;
    adminPollingStatus.mode = 'webhook';
    adminPollingStatus.lastError = null;
  }
  return { ok: Boolean(res.ok), hookUrl, username: adminBotUsernameCache, description: res.description || null };
}

async function startAdminPolling() {
  const token = await getAdminBotToken();
  if (!token) {
    adminPollingStatus.configured = false;
    adminPollingStatus.running = false;
    adminPollingStatus.botUsername = null;
    adminPollingStatus.lastError = 'ADMIN_BOT_TOKEN kiritilmagan';
    console.log('ℹ️ Admin approval bot token not configured yet (waiting for ADMIN_BOT_TOKEN or pro-settings.json).');
    return;
  }

  if (isPolling) return;
  adminPollingStatus.configured = true;
  adminPollingStatus.startedAt = new Date().toISOString();
  adminPollingStatus.lastError = null;

  const me = await callAdminBot('getMe', {}, false, token);
  if (me.ok && me.result && me.result.username) {
    adminBotUsernameCache = me.result.username;
    adminPollingStatus.botUsername = adminBotUsernameCache;
  } else {
    adminPollingStatus.lastError = me.description || me.error || 'getMe failed';
    console.error('AdminBot getMe failed:', adminPollingStatus.lastError);
    adminPollingStatus.running = false;
    return;
  }

  await callAdminBot('setMyCommands', {
    commands: [
      { command: 'start', description: 'Admin panel va statistika' },
      { command: 'pending', description: 'Tekshiruvdagi cheklar' },
      { command: 'myid', description: 'Telegram ID ni bilish' }
    ]
  }, false, token);

  const webhookBase = getWebhookBaseUrl();
  if (webhookBase) {
    const hookUrl = `${webhookBase}/api/tg-webhook/admin`;
    const hookRes = await callAdminBot('setWebhook', { url: hookUrl }, false, token);
    if (hookRes.ok) {
      adminPollingStatus.running = true;
      adminPollingStatus.mode = 'webhook';
      console.log(`🛡️ Admin Approval Bot (@${adminBotUsernameCache}) webhook active: ${hookUrl}`);
      return;
    }
    console.warn('AdminBot webhook registration failed, falling back to polling:', hookRes.description);
  }

  isPolling = true;
  adminPollingStatus.running = true;
  adminPollingStatus.mode = 'polling';
  console.log(`🛡️ StudentCompass Admin Approval Bot (@${adminBotUsernameCache}) polling started...`);
  await callAdminBot('deleteWebhook', { drop_pending_updates: false }, false, token);

  while (isPolling) {
    const currentToken = await getAdminBotToken();
    if (!currentToken) break;

    activeAbortController = new AbortController();
    const timeout = setTimeout(() => activeAbortController.abort(), 45000);
    try {
      const res = await fetch(`https://api.telegram.org/bot${currentToken}/getUpdates?offset=${lastUpdateId + 1}&timeout=30`, {
        signal: activeAbortController.signal
      });
      const data = await res.json();
      adminPollingStatus.lastPollAt = new Date().toISOString();

      if (data.ok && Array.isArray(data.result)) {
        adminPollingStatus.lastError = null;
        for (const update of data.result) {
          lastUpdateId = update.update_id;
          adminPollingStatus.updatesProcessed += 1;
          await handleAdminUpdate(update);
        }
      } else {
        const desc = data.description || 'Unknown AdminBot polling error';
        adminPollingStatus.lastError = desc;
        console.error(`AdminBot polling rejected: ${desc}`);
        await new Promise(r => setTimeout(r, desc.toLowerCase().includes('conflict') ? 5000 : 2500));
      }
    } catch (err) {
      adminPollingStatus.lastPollAt = new Date().toISOString();
      if (err.name !== 'AbortError') {
        adminPollingStatus.lastError = err.message;
        console.error('AdminBot polling error:', err.message);
      }
      if (isPolling) await new Promise(r => setTimeout(r, 3000));
    } finally {
      clearTimeout(timeout);
      activeAbortController = null;
    }
  }

  adminPollingStatus.running = false;
}

function stopAdminPolling() {
  isPolling = false;
  adminPollingStatus.running = false;
  if (activeAbortController) {
    try { activeAbortController.abort(); } catch {}
  }
}

async function restartAdminPolling() {
  stopAdminPolling();
  lastUpdateId = 0;
  await new Promise(r => setTimeout(r, 200));
  startAdminPolling();
}

module.exports = {
  startAdminPolling,
  stopAdminPolling,
  restartAdminPolling,
  registerAdminWebhook,
  verifyToken,
  hasAdminBotConfigured,
  forwardOrderProofToAdmins,
  notifyAdminsNewLead,
  reconstructOrderFromMessage,
  handleAdminUpdate,
  recordWebhookUpdate: () => {
    adminPollingStatus.updatesProcessed += 1;
    adminPollingStatus.lastPollAt = new Date().toISOString();
  },
  isAuthorizedAdmin,
  getAdminIds,
  getAdminBotUsername: () => adminBotUsernameCache,
  getAdminPollingStatus: () => ({ ...adminPollingStatus })
};
