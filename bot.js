/**
 * StudentCompass — Telegram Bot Authentication, Profile & Compass PRO Payment Service
 * Runs on native Node.js (v18+) without third-party dependencies.
 */

const storage = require('./storage.js');

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '9252293055:AAHcAaRJGAD9NpVvArZOpT_17vSDskQHeOA';
const TG_API = `https://api.telegram.org/bot${BOT_TOKEN}`;
const DEFAULT_ADMIN_IDS = [8910938102, 8650751887];
const DEFAULT_PUBLIC_SITE_URL = 'https://studentcompassuz.vercel.app';

let botUsernameCache = 'studentcompass_bot';

async function loadUsers() {
  return await storage.loadUsers();
}

async function saveUsers(users) {
  return await storage.saveUsers(users);
}

async function loadProOrders() {
  return await storage.loadProOrders();
}

async function saveProOrders(orders) {
  return await storage.saveProOrders(orders);
}

async function loadProSettings() {
  const s = await storage.loadProSettingsRaw();
  const rawAdminIds = Array.isArray(s.adminTelegramIds)
    ? s.adminTelegramIds
    : String(s.adminTelegramIds || '')
        .split(',')
        .map(v => Number(v.trim()))
        .filter(Boolean);

  return {
    cardNumber: (s.cardNumber || process.env.PRO_CARD_NUMBER || '').replace(/\s+/g, ''),
    cardHolder: (s.cardHolder || process.env.PRO_CARD_HOLDER || 'StudentCompass').trim(),
    price: Number(s.price || 29000) || 29000,
    adminTelegramIds: rawAdminIds,
    adminBotToken: (process.env.ADMIN_BOT_TOKEN || s.adminBotToken || '').trim()
  };
}

async function getAdminIds() {
  const envIds = (process.env.ADMIN_TELEGRAM_IDS || '')
    .split(',')
    .map(id => Number(id.trim()))
    .filter(Boolean);
  const s = await loadProSettings();
  const settingsIds = s.adminTelegramIds || [];
  const combined = Array.from(new Set([...envIds, ...settingsIds]));
  return combined.length ? combined : DEFAULT_ADMIN_IDS;
}

function createOrderId() {
  return 'SC-' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 10);
}

function normalizePhoneDigits(phone) {
  return String(phone || '').replace(/[^\d]/g, '');
}

function formatCardNumber(card) {
  const clean = String(card || '').replace(/\s+/g, '');
  if (!clean) return 'Administrator karta raqamini sozlamagan';
  return clean.replace(/(.{4})/g, '$1 ').trim();
}

function formatMoney(amount) {
  return Number(amount || 29000).toLocaleString('uz-UZ') + " so'm";
}

function getPublicSiteUrl() {
  const raw = (
    process.env.SITE_URL ||
    DEFAULT_PUBLIC_SITE_URL
  ).trim();
  const candidate = raw.startsWith('http') ? raw : `https://${raw}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' || !parsed.hostname || parsed.hostname === 'localhost') {
      return DEFAULT_PUBLIC_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return DEFAULT_PUBLIC_SITE_URL;
  }
}

function formatRemainingDays(expiresAt) {
  if (!expiresAt) return '';
  const diffMs = new Date(expiresAt).getTime() - Date.now();
  if (diffMs <= 0) return 'muddati tugagan';
  const days = Math.ceil(diffMs / (24 * 60 * 60 * 1000));
  return `${days} kun qoldi`;
}

function isProCurrentlyActive(pro) {
  if (!pro || pro.status !== 'active') return false;
  if (!pro.expiresAt) return true;
  return new Date(pro.expiresAt).getTime() > Date.now();
}

function findActiveProForUser(user, orders) {
  if (user && isProCurrentlyActive(user.pro)) return user.pro;
  if (!user) return null;
  const userDigits = normalizePhoneDigits(user.phone);
  const matchedOrder = (orders || []).find(o => {
    if (o.status !== 'active') return false;
    if (o.expiresAt && new Date(o.expiresAt).getTime() <= Date.now()) return false;
    const oDigits = normalizePhoneDigits(o.phone);
    return (
      (user.telegramId && o.telegramId && Number(o.telegramId) === Number(user.telegramId)) ||
      (userDigits && oDigits && (oDigits === userDigits || oDigits.endsWith(userDigits) || userDigits.endsWith(oDigits))) ||
      (user.username && o.username && o.username.toLowerCase() === user.username.toLowerCase())
    );
  });
  if (!matchedOrder) return null;
  return {
    status: 'active',
    expiresAt: matchedOrder.expiresAt,
    activatedAt: matchedOrder.confirmedAt,
    orderId: matchedOrder.id
  };
}

async function callTelegram(method, payload = {}) {
  try {
    const res = await fetch(`${TG_API}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      console.error(`Telegram API rejected ${method}: HTTP ${res.status}; ${data.description || 'unknown error'}`);
    }
    return data;
  } catch (err) {
    console.error(`Telegram API error (${method}):`, err.message);
    return { ok: false, error: err.message };
  }
}

async function sendMessage(chatId, text, extra = {}) {
  return await callTelegram('sendMessage', {
    chat_id: chatId,
    text: text,
    parse_mode: 'HTML',
    ...extra
  });
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return str.toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function buildMainMenuKeyboard() {
  const settings = await loadProSettings();
  const siteUrl = getPublicSiteUrl();
  const keyboard = [
    [{ text: `💳 Compass PRO olish (${formatMoney(settings.price)})`, callback_data: 'pro_buy' }],
    [
      { text: '📦 PRO Holatim', callback_data: 'pro_status' },
      { text: '👤 Profilim', callback_data: 'pro_profile' }
    ],
    [
      { text: '🎯 Ball Prognozi', url: `${siteUrl}/prognosis.html` },
      { text: '📝 Blok Testlar', url: `${siteUrl}/tests.html` }
    ],
    [
      { text: '🏛 OTMlar Bazasi', url: `${siteUrl}/universities.html` },
      { text: '🌐 Saytga kirish', url: siteUrl }
    ]
  ];
  return { inline_keyboard: keyboard };
}

async function sendMainMenu(chatId, firstName = '', existingUser = null) {
  const settings = await loadProSettings();
  const hello = firstName ? `Assalomu alaykum, <b>${escapeHtml(firstName)}</b>! ` : '';
  let proBanner = '';
  if (existingUser) {
    const orders = await loadProOrders();
    const activePro = findActiveProForUser(existingUser, orders);
    if (activePro) {
      const rem = activePro.expiresAt ? ` (${formatRemainingDays(activePro.expiresAt)})` : '';
      proBanner = `\n⚡ <b>Compass PRO:</b> ✅ Faol${rem}\n`;
    }
  }
  await sendMessage(
    chatId,
    `🎓 <b>StudentCompass Rasmiy Boti</b>\n` +
    `${proBanner}\n` +
    `${hello}Kerakli bo'limni tanlang:\n\n` +
    `• <b>Compass PRO</b> — 5 bosqichli strategiya, barcha 33 ta OTM tahlili va PDF hisobot (${formatMoney(settings.price)})\n` +
    `• <b>Profilim</b> — saytga kirish uchun login/parol va telefon tasdiqlash\n` +
    `• <b>Saytga kirish</b> — onlayn kalkulyator, OTMlar va blok testlar`,
    { reply_markup: await buildMainMenuKeyboard() }
  );
}

/**
 * Display User Profile Menu with Edit options & PRO Status
 */
async function sendUserProfileMenu(chatId, user) {
  const orders = await loadProOrders();
  const activePro = findActiveProForUser(user, orders);
  const proStatusLine = activePro
    ? `⚡ <b>Compass PRO:</b> ✅ Faol (${activePro.expiresAt ? new Date(activePro.expiresAt).toLocaleDateString('uz-UZ') + ' gacha • ' + formatRemainingDays(activePro.expiresAt) : 'cheksiz'})`
    : `⚡ <b>Compass PRO:</b> ⚪ Faol emas`;

  const msg = `👤 <b>Abituriyent Profili:</b>\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `📌 <b>Ism-sharif:</b> ${escapeHtml(user.name)}\n` +
    `📱 <b>Telefon raqam:</b> <code>${escapeHtml(user.phone)}</code>\n` +
    `🔗 <b>Login (username):</b> <code>${escapeHtml(user.username)}</code>\n` +
    `🔑 <b>Parol:</b> <code>${escapeHtml(user.password)}</code>\n` +
    `${proStatusLine}\n` +
    `━━━━━━━━━━━━━━━━━━━━\n\n` +
    `Quyidagi tugmalar orqali ma'lumotlaringizni boshqarishingiz mumkin:`;

  const siteUrl = getPublicSiteUrl();
  const keyboard = [
    [
      { text: "✏️ Parolni o'zgartirish", callback_data: 'edit_password' },
      { text: "✏️ Loginni o'zgartirish", callback_data: 'edit_username' }
    ],
    [
      { text: '💳 Compass PRO olish', callback_data: 'pro_buy' },
      { text: '📦 Buyurtmalarim', callback_data: 'pro_status' }
    ],
    [
      { text: '🎯 Ball Prognozi', url: `${siteUrl}/prognosis.html` },
      { text: '🌐 Saytga kirish', url: siteUrl }
    ]
  ];

  await sendMessage(chatId, msg, {
    reply_markup: { inline_keyboard: keyboard }
  });
}

async function sendProPaymentInstructions(chatId, order) {
  const settings = await loadProSettings();
  const cardFormatted = formatCardNumber(settings.cardNumber);
  const cardHolder = settings.cardHolder || 'StudentCompass';
  const amount = order.amount || settings.price || 29000;

  await sendMessage(
    chatId,
    `💳 <b>Compass PRO To'lovi</b>\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
    `👤 Mijoz: <b>${escapeHtml(order.name)}</b>\n` +
    `💰 Summa: <b>${formatMoney(amount)}</b>\n` +
    `🏦 Karta raqami: <code>${escapeHtml(cardFormatted)}</code>\n` +
    `👤 Karta egasi: <b>${escapeHtml(cardHolder)}</b>\n` +
    `━━━━━━━━━━━━━━━━━━━━\n\n` +
    `1️⃣ Yuqoridagi kartaga Click, Payme, Uzum Bank yoki bank ilovasi orqali <b>${formatMoney(amount)}</b> o'tkazing.\n` +
    `2️⃣ To'lov chekining <b>rasmini (skrinshot)</b> yoki <b>PDF faylini</b> shu yerga yuboring.`,
    {
      reply_markup: {
        keyboard: [[{ text: '❌ Buyurtmani bekor qilish' }]],
        resize_keyboard: true,
        one_time_keyboard: true
      }
    }
  );
}

async function sendProStatusSummary(chatId, userId, existingUser) {
  const orders = (await loadProOrders()).filter(o =>
    Number(o.telegramId) === Number(userId) ||
    Number(o.telegramChatId) === Number(chatId) ||
    (existingUser && existingUser.phone && normalizePhoneDigits(o.phone) === normalizePhoneDigits(existingUser.phone))
  );

  if (!orders.length) {
    await sendMessage(
      chatId,
      `📦 <b>Buyurtmalar tarixi bo'sh</b>\n\nSizda hozircha Compass PRO buyurtmasi yo'q.`,
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '💳 Compass PRO sotib olish', callback_data: 'pro_buy' }],
            [{ text: '🏠 Bosh menyu', callback_data: 'main_menu' }]
          ]
        }
      }
    );
    return;
  }

  const latest = orders.slice(-3).reverse();
  const statusLabels = {
    pending: '⏳ Chek kutilmoqda',
    checking: '🔎 Admin tekshiruvida',
    active: '✅ Faol (Tasdiqlangan)',
    expired: '⌛ Muddati tugagan',
    rejected: '❌ Rad etilgan',
    revoked: '⛔ To\'xtatilgan'
  };

  const lines = latest.map(o => {
    const effectiveStatus = (o.status === 'active' && o.expiresAt && new Date(o.expiresAt).getTime() <= Date.now())
      ? 'expired'
      : o.status;
    const expiry = o.expiresAt ? `\n   ⏰ Tugash: ${new Date(o.expiresAt).toLocaleDateString('uz-UZ')}` : '';
    const reason = effectiveStatus === 'rejected' && o.rejectReason ? `\n   💬 Sabab: ${escapeHtml(o.rejectReason)}` : '';
    return `🆔 <code>${escapeHtml(o.id)}</code> — <b>${statusLabels[effectiveStatus] || effectiveStatus}</b>\n   💰 ${formatMoney(o.amount)}${expiry}${reason}`;
  });

  const keyboard = [];
  const resumable = latest.find(o => o.status === 'pending' || o.status === 'rejected');
  if (resumable) {
    keyboard.push([{ text: `📷 ${resumable.id} uchun chek yuborish`, callback_data: `retry_pro:${resumable.id}` }]);
  }
  keyboard.push([{ text: '💳 Yangi PRO buyurtma', callback_data: 'pro_buy' }]);
  keyboard.push([{ text: '🏠 Bosh menyu', callback_data: 'main_menu' }]);

  await sendMessage(
    chatId,
    `📦 <b>Oxirgi PRO Buyurtmalaringiz:</b>\n\n${lines.join('\n\n')}`,
    { reply_markup: { inline_keyboard: keyboard } }
  );
}

async function createProOrderAndPromptProof({ chatId, userId, username, name, phone }) {
  const settings = await loadProSettings();
  const order = {
    id: createOrderId(),
    name,
    phone,
    username: username || '',
    telegramId: userId,
    telegramChatId: chatId,
    telegramUsername: username || '',
    score: 0,
    subject: 'all',
    tariff: '30_kun',
    amount: settings.price || 29000,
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

  await storage.setUserState(userId, { step: 'AWAITING_PRO_PROOF', data: { orderId: order.id } });
  await sendProPaymentInstructions(chatId, order);
}

async function notifyAdminsWithProof(order, fileId, proofType) {
  // Prefer dedicated Admin Approval Bot when configured
  try {
    const adminBot = require('./admin-bot.js');
    if (typeof adminBot.hasAdminBotConfigured === 'function' && (await adminBot.hasAdminBotConfigured())) {
      const fileData = await fetchTelegramFileBuffer(fileId);
      const sent = await adminBot.forwardOrderProofToAdmins(order, fileData);
      if (sent) return;
      console.warn('Dedicated AdminBot delivery failed, falling back to customer bot notification.');
    }
  } catch (err) {
    console.warn('AdminBot handoff warning:', err.message);
  }

  const adminIds = await getAdminIds();
  if (!adminIds.length) {
    console.warn('No admin Telegram IDs configured for PRO notification.');
    return;
  }

  const caption =
    `💳 <b>Yangi PRO to'lov cheki!</b>\n\n` +
    `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
    `👤 Ism: <b>${escapeHtml(order.name)}</b>\n` +
    `📱 Telefon: <code>${escapeHtml(order.phone)}</code>\n` +
    `💰 Summa: <b>${formatMoney(order.amount)}</b>\n` +
    `🔗 Telegram: ${order.telegramUsername ? '@' + escapeHtml(order.telegramUsername) : `ID: <code>${order.telegramId}</code>`}`;

  const replyMarkup = {
    inline_keyboard: [
      [
        { text: '✅ Tasdiqlash (30 kun)', callback_data: `pro_confirm:${order.id}:30` },
        { text: '🎁 90 kun', callback_data: `pro_confirm:${order.id}:90` }
      ],
      [
        { text: '❌ Rad etish', callback_data: `pro_reject:${order.id}` }
      ]
    ]
  };

  for (const adminId of adminIds) {
    if (proofType === 'document') {
      await callTelegram('sendDocument', {
        chat_id: adminId,
        document: fileId,
        caption,
        parse_mode: 'HTML',
        reply_markup: replyMarkup
      });
    } else {
      await callTelegram('sendPhoto', {
        chat_id: adminId,
        photo: fileId,
        caption,
        parse_mode: 'HTML',
        reply_markup: replyMarkup
      });
    }
  }
}

async function linkOrderProToUser(order, days) {
  const users = await loadUsers();
  const orderDigits = normalizePhoneDigits(order.phone);
  const targetIndex = users.findIndex(u => {
    const uDigits = normalizePhoneDigits(u.phone);
    return (
      (order.telegramId && u.telegramId && Number(u.telegramId) === Number(order.telegramId)) ||
      (orderDigits && uDigits && (uDigits === orderDigits || uDigits.endsWith(orderDigits) || orderDigits.endsWith(uDigits))) ||
      (order.username && u.username && u.username.toLowerCase() === order.username.toLowerCase())
    );
  });

  if (targetIndex !== -1) {
    users[targetIndex].pro = {
      status: 'active',
      expiresAt: order.expiresAt,
      activatedAt: order.confirmedAt,
      orderId: order.id,
      days: Number(days || 30),
      gift: true
    };
    await saveUsers(users);
    return users[targetIndex];
  }
  return null;
}

/**
 * Handle incoming updates from Telegram
 */
async function handleUpdate(update) {
  if (update.callback_query) {
    await handleCallbackQuery(update.callback_query);
    return;
  }

  const message = update.message;
  if (!message || !message.from) return;

  const chatId = message.chat.id;
  const userId = message.from.id;
  const text = message.text ? message.text.trim() : '';

  let state = (await storage.getUserState(userId)) || { step: 'IDLE', data: {} };
  const users = await loadUsers();
  const existingUser = users.find(u => Number(u.telegramId) === Number(userId));

  // Global cancel / exit state
  if (text === '❌ Buyurtmani bekor qilish' || text === '/cancel') {
    await storage.deleteUserState(userId);
    await sendMessage(chatId, `❌ Jarayon bekor qilindi.`, {
      reply_markup: { remove_keyboard: true }
    });
    await sendMainMenu(chatId, message.from.first_name || '', existingUser);
    return;
  }

  if (text === '/site' || text === '/sayt') {
    const siteUrl = getPublicSiteUrl();
    await sendMessage(
      chatId,
      `🌐 <b>StudentCompass Rasmiy Sayti</b>\n\n` +
      `🔗 Manzil: ${siteUrl}\n\n` +
      `Kerakli bo'limni to'g'ridan-to'g'ri oching:`,
      {
        reply_markup: {
          inline_keyboard: [
            [{ text: '🌐 Asosiy sahifa (Saytga kirish)', url: siteUrl }],
            [
              { text: '🎯 Ball Prognozi', url: `${siteUrl}/prognosis.html` },
              { text: '📝 Blok Testlar', url: `${siteUrl}/tests.html` }
            ],
            [
              { text: '🏛 33 ta OTM Bazasi', url: `${siteUrl}/universities.html` },
              { text: '🎓 Imtiyozlar', url: `${siteUrl}/privileges.html` }
            ]
          ]
        }
      }
    );
    return;
  }

  if (text === '/myid') {
    await sendMessage(
      chatId,
      `🆔 Sizning Telegram ID raqamingiz: <code>${userId}</code>\n` +
      `Admin paneldagi PRO sozlamalariga shu raqamni kiritishingiz mumkin.`
    );
    return;
  }

  if (text === '/help') {
    const settings = await loadProSettings();
    const siteUrl = getPublicSiteUrl();
    await sendMessage(
      chatId,
      `ℹ️ <b>StudentCompass Bot Yordam</b>\n\n` +
      `/start — Asosiy menyu\n` +
      `/pro — Compass PRO sotib olish (${formatMoney(settings.price)})\n` +
      `/status — PRO buyurtmalar holati\n` +
      `/profile — Profil, login va parol\n` +
      `/site — Sayt va bo'limlarga kirish\n` +
      `/password — Parolni o'zgartirish\n` +
      `/username — Loginni o'zgartirish\n` +
      `/myid — Telegram ID raqamingiz\n` +
      `/cancel — Joriy amalni bekor qilish`,
      {
        reply_markup: {
          inline_keyboard: [[{ text: '🌐 Saytga kirish', url: siteUrl }]]
        }
      }
    );
    return;
  }

  if (text === '/pro') {
    await storage.deleteUserState(userId);
    if (existingUser) {
      await sendMessage(
        chatId,
        `💳 <b>Compass PRO Buyurtma</b>\n\n` +
        `Sizning profilingiz topildi: <b>${escapeHtml(existingUser.name)}</b> (<code>${escapeHtml(existingUser.phone)}</code>).\n` +
        `Shu ma'lumotlar bilan buyurtma yaratilsinmi?`,
        {
          reply_markup: {
            inline_keyboard: [
              [{ text: '✅ Ha, tezkor buyurtma yaratish', callback_data: 'pro_quick_order' }],
              [{ text: '✏️ Boshqa ism/raqam kiritish', callback_data: 'pro_custom_order' }],
              [{ text: '📦 Avvalgi buyurtmalarim', callback_data: 'pro_status' }]
            ]
          }
        }
      );
    } else {
      await storage.setUserState(userId, { step: 'AWAITING_PRO_NAME', data: {} });
      await sendMessage(chatId, `👤 Compass PRO uchun <b>ism va familiyangizni</b> yozing:`, {
        reply_markup: {
          keyboard: [[{ text: '❌ Buyurtmani bekor qilish' }]],
          resize_keyboard: true,
          one_time_keyboard: true
        }
      });
    }
    return;
  }

  if (text === '/status') {
    await sendProStatusSummary(chatId, userId, existingUser);
    return;
  }

  // Handle /start command (including deep links: ?start=auth_... and ?start=pro_...)
  if (text.startsWith('/start')) {
    await storage.deleteUserState(userId);
    const parts = text.split(/\s+/);
    const param = parts[1] || '';
    const sessionToken = param.startsWith('auth_') ? param : null;
    const proOrderId = param.startsWith('pro_') ? param.slice(4) : null;

    if (parts.length === 1 || !param) {
      await sendMainMenu(chatId, message.from.first_name || '', existingUser);
      return;
    }

    if (proOrderId) {
      const orders = await loadProOrders();
      let order = orders.find(item => item.id === proOrderId);
      if (!order) {
        const settings = await loadProSettings();
        order = {
          id: proOrderId,
          name: (existingUser && existingUser.name) || `${message.from.first_name || ''} ${message.from.last_name || ''}`.trim() || 'Abituriyent',
          phone: (existingUser && existingUser.phone) || (message.from.username ? `@${message.from.username}` : `TG:${userId}`),
          username: (existingUser && existingUser.username) || message.from.username || '',
          telegramId: userId,
          telegramChatId: chatId,
          telegramUsername: message.from.username || '',
          score: 0,
          subject: 'all',
          tariff: '30_kun',
          amount: settings.price || 29000,
          status: 'pending',
          createdAt: new Date().toISOString(),
          proofFileId: null,
          proofType: null,
          proofReceivedAt: null,
          confirmedAt: null,
          expiresAt: null
        };
        orders.push(order);
      }

      if (order.status === 'active') {
        const expText = order.expiresAt ? new Date(order.expiresAt).toLocaleDateString('uz-UZ') : 'faol';
        await sendMessage(
          chatId,
          `✅ <code>${escapeHtml(proOrderId)}</code> buyurtmasi uchun <b>Compass PRO</b> allaqachon faol! (Muddat: ${escapeHtml(expText)})`
        );
        return;
      }

      if (order.status === 'checking') {
        await sendMessage(
          chatId,
          `⏳ <code>${escapeHtml(proOrderId)}</code> buyurtmasi uchun chekingiz allaqachon yuborilgan va administrator tekshiruvida.\n\nAgar qayta chek yubormoqchi bo'lsangiz, pastdagi tugmani bosing:`,
          {
            reply_markup: {
              inline_keyboard: [[{ text: '📷 Qayta chek yuborish', callback_data: `retry_pro:${proOrderId}` }]]
            }
          }
        );
        return;
      }

      order.telegramId = userId;
      order.telegramChatId = chatId;
      if (message.from.username) order.telegramUsername = message.from.username;
      await saveProOrders(orders);

      await storage.setUserState(userId, { step: 'AWAITING_PRO_PROOF', data: { orderId: proOrderId } });
      await sendProPaymentInstructions(chatId, order);
      return;
    }

    // Auth flow for existing user
    if (existingUser) {
      const activePro = findActiveProForUser(existingUser, await loadProOrders());
      if (sessionToken) {
        await storage.setWebAuthSession(sessionToken, {
          status: 'approved',
          createdAt: Date.now(),
          user: {
            id: existingUser.id,
            name: existingUser.name,
            username: existingUser.username,
            phone: existingUser.phone,
            telegramId: existingUser.telegramId,
            pro: activePro || existingUser.pro || null
          }
        });
        await sendMessage(
          chatId,
          `✅ <b>Tasdiqlandi, xush kelibsiz!</b>\n\nSaytga kirishingiz muvaffaqiyatli tasdiqlandi. Brauzeringizga qaytishingiz yoki pastdagi tugma orqali saytni ochishingiz mumkin! 🚀`,
          {
            reply_markup: {
              inline_keyboard: [[{ text: '🌐 Saytga kirish', url: getPublicSiteUrl() }]]
            }
          }
        );
      }
      await sendUserProfileMenu(chatId, existingUser);
      return;
    }

    // New Registration Flow (?start=auth_... or direct auth)
    await storage.setUserState(userId, {
      step: 'AWAITING_CONTACT',
      sessionToken: sessionToken,
      data: {
        telegramId: userId,
        firstName: message.from.first_name || '',
        lastName: message.from.last_name || '',
        username: message.from.username ? message.from.username.toLowerCase() : ''
      }
    });

    const greeting =
      `Assalomu alaykum, <b>${escapeHtml(message.from.first_name || 'Abituriyent')}</b>! 🎓\n\n` +
      `<b>StudentCompass</b> — O'zbekiston OTMlari qabul platformasiga xush kelibsiz!\n\n` +
      `Ro'yxatdan o'tish uchun pastdagi <b>«📱 Telefon raqamni yuborish»</b> tugmasini bosing:`;

    await sendMessage(chatId, greeting, {
      reply_markup: {
        keyboard: [[{ text: '📱 Telefon raqamni yuborish', request_contact: true }]],
        resize_keyboard: true,
        one_time_keyboard: true
      }
    });
    return;
  }

  // Handle PRO Name input
  if (state.step === 'AWAITING_PRO_NAME') {
    if (!text || text.length < 3) {
      await sendMessage(chatId, `Iltimos, ism va familiyangizni to'liq yozing (kamida 3 ta harf).`);
      return;
    }
    state.data.name = text;
    state.step = 'AWAITING_PRO_PHONE';
    await storage.setUserState(userId, state);
    await sendMessage(chatId, `📱 Telefon raqamingizni yuboring (yoki tugmani bosing):`, {
      reply_markup: {
        keyboard: [
          [{ text: '📱 Telefon raqamni yuborish', request_contact: true }],
          [{ text: '❌ Buyurtmani bekor qilish' }]
        ],
        resize_keyboard: true,
        one_time_keyboard: true
      }
    });
    return;
  }

  // Handle PRO Phone input (contact or text)
  if (state.step === 'AWAITING_PRO_PHONE') {
    const rawPhone = message.contact?.phone_number
      ? '+' + message.contact.phone_number.replace(/^\+/, '')
      : text.replace(/[^\d+]/g, '');
    if (normalizePhoneDigits(rawPhone).length < 9) {
      await sendMessage(chatId, `Iltimos, to'g'ri telefon raqamni kiriting (masalan: +998901234567).`);
      return;
    }

    await createProOrderAndPromptProof({
      chatId,
      userId,
      username: message.from.username || '',
      name: state.data.name,
      phone: rawPhone
    });
    return;
  }

  // Handle PRO Receipt Upload (Photo OR Document like uncompressed image / PDF)
  if (state.step === 'AWAITING_PRO_PROOF') {
    let fileId = null;
    let proofType = null;

    if (message.photo && message.photo.length) {
      fileId = message.photo[message.photo.length - 1].file_id;
      proofType = 'photo';
    } else if (message.document && message.document.file_id) {
      const mime = (message.document.mime_type || '').toLowerCase();
      if (mime.startsWith('image/') || mime === 'application/pdf') {
        fileId = message.document.file_id;
        proofType = 'document';
      } else {
        await sendMessage(chatId, `⚠️ Iltimos, chekni <b>rasm (JPG/PNG)</b> yoki <b>PDF</b> ko'rinishida yuboring.`);
        return;
      }
    }

    if (!fileId) {
      await sendMessage(
        chatId,
        `📷 Iltimos, to'lov chekining <b>skrinshot rasmini</b> yoki <b>PDF faylini</b> shu chatga yuboring.\n<i>(Bekor qilish uchun «❌ Buyurtmani bekor qilish» tugmasini bosing)</i>`
      );
      return;
    }

    const orderId = state.data?.orderId;
    const orders = await loadProOrders();
    let order = orders.find(item => item.id === orderId);
    if (!order) {
      const settings = await loadProSettings();
      order = {
        id: orderId || createOrderId(),
        name: (existingUser && existingUser.name) || `${message.from.first_name || ''} ${message.from.last_name || ''}`.trim() || 'Abituriyent',
        phone: (existingUser && existingUser.phone) || (message.from.username ? `@${message.from.username}` : `TG:${userId}`),
        username: (existingUser && existingUser.username) || message.from.username || '',
        telegramId: userId,
        telegramChatId: chatId,
        telegramUsername: message.from.username || '',
        score: 0,
        subject: 'all',
        tariff: '30_kun',
        amount: settings.price || 29000,
        status: 'pending',
        createdAt: new Date().toISOString(),
        proofFileId: null,
        proofType: null,
        proofReceivedAt: null,
        confirmedAt: null,
        expiresAt: null
      };
      orders.push(order);
    }

    order.status = 'checking';
    order.proofFileId = fileId;
    order.proofType = proofType;
    order.proofReceivedAt = new Date().toISOString();
    order.telegramId = userId;
    order.telegramChatId = chatId;
    if (message.from.username) order.telegramUsername = message.from.username;
    await saveProOrders(orders);
    await storage.deleteUserState(userId);

    await sendMessage(
      chatId,
      `✅ <b>Chek qabul qilindi!</b>\n\n` +
      `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
      `⏳ Administrator tekshiruvidan so'ng Compass PRO avtomatik faollashadi (odatda 5–15 daqiqa). Saytdagi oyna ham avtomatik yangilanadi!`,
      {
        reply_markup: { remove_keyboard: true }
      }
    );

    await notifyAdminsWithProof(order, fileId, proofType);
    return;
  }

  // Handle /profile or /menu
  if (text === '/profile' || text === '/menu') {
    if (existingUser) {
      await sendUserProfileMenu(chatId, existingUser);
    } else {
      await sendMainMenu(chatId, message.from.first_name || '', existingUser);
    }
    return;
  }

  // Handle /password shortcut
  if (text === '/password') {
    if (!existingUser) {
      await sendMessage(chatId, `Avval ro'yxatdan o'ting: /start`);
      return;
    }
    await storage.setUserState(userId, { step: 'EDITING_PASSWORD' });
    await sendMessage(chatId, `🔐 <b>Yangi parolni kiriting:</b>\n\nKamida 4 ta belgi yozing:`, {
      reply_markup: {
        inline_keyboard: [[{ text: '❌ Bekor qilish', callback_data: 'cancel_edit' }]]
      }
    });
    return;
  }

  // Handle /username shortcut
  if (text === '/username') {
    if (!existingUser) {
      await sendMessage(chatId, `Avval ro'yxatdan o'ting: /start`);
      return;
    }
    await storage.setUserState(userId, { step: 'EDITING_USERNAME' });
    await sendMessage(chatId, `✏️ <b>Yangi login (username)ni kiriting:</b>\n\nKamida 3 ta belgi (lotin harflari, raqamlar, _):`, {
      reply_markup: {
        inline_keyboard: [[{ text: '❌ Bekor qilish', callback_data: 'cancel_edit' }]]
      }
    });
    return;
  }

  // Handle Password Edit State
  if (state.step === 'EDITING_PASSWORD') {
    if (!text || text.length < 4) {
      await sendMessage(chatId, `⚠️ Parol kamida <b>4 ta</b> belgidan iborat bo'lishi kerak. Qaytadan yozing:`);
      return;
    }

    const uIdx = users.findIndex(u => Number(u.telegramId) === Number(userId));
    if (uIdx !== -1) {
      users[uIdx].password = text;
      await saveUsers(users);
      await storage.deleteUserState(userId);
      await sendMessage(chatId, `✅ <b>Parolingiz o'zgartirildi!</b>\n\nYangi parol: <code>${escapeHtml(text)}</code>`);
      await sendUserProfileMenu(chatId, users[uIdx]);
    } else {
      await storage.deleteUserState(userId);
      await sendMessage(chatId, `Foydalanuvchi topilmadi. /start bosing.`);
    }
    return;
  }

  // Handle Username Edit State
  if (state.step === 'EDITING_USERNAME') {
    const cleanUser = text.toLowerCase().replace(/^@/, '');
    if (cleanUser.length < 3 || !/^[a-zA-Z0-9_.-]+$/.test(cleanUser)) {
      await sendMessage(chatId, `⚠️ Login kamida 3 ta belgidan iborat va lotin harflari, raqamlar hamda _ dan tashkil topgan bo'lishi kerak. Qaytadan yozing:`);
      return;
    }

    const isTaken = users.some(u => Number(u.telegramId) !== Number(userId) && (u.username || '').toLowerCase() === cleanUser);
    if (isTaken) {
      await sendMessage(chatId, `⚠️ <code>${escapeHtml(cleanUser)}</code> logini band! Boshqa login kiriting:`);
      return;
    }

    const uIdx = users.findIndex(u => Number(u.telegramId) === Number(userId));
    if (uIdx !== -1) {
      users[uIdx].username = cleanUser;
      await saveUsers(users);
      await storage.deleteUserState(userId);
      await sendMessage(chatId, `✅ <b>Loginingiz o'zgartirildi!</b>\n\nYangi login: <code>${escapeHtml(cleanUser)}</code>`);
      await sendUserProfileMenu(chatId, users[uIdx]);
    } else {
      await storage.deleteUserState(userId);
      await sendMessage(chatId, `Foydalanuvchi topilmadi. /start bosing.`);
    }
    return;
  }

  // Handle Contact Received OR Manual Phone Input (Registration)
  if (message.contact || (state.step === 'AWAITING_CONTACT' && text)) {
    let phone = '';
    if (message.contact) {
      phone = message.contact.phone_number;
      if (!phone.startsWith('+')) phone = '+' + phone;
    } else {
      const digits = normalizePhoneDigits(text);
      if (digits.length === 9) {
        phone = '+998' + digits;
      } else if (digits.length >= 10 && digits.length <= 15) {
        phone = '+' + digits;
      } else {
        await sendMessage(
          chatId,
          `⚠️ Iltimos, pastdagi <b>«📱 Telefon raqamni yuborish»</b> tugmasini bosing yoki raqamni to'g'ri formatda yozing (masalan: <code>+998901234567</code>):`
        );
        return;
      }
    }

    state.data = state.data || {};
    state.data.phone = phone;
    state.data.contactName = message.contact
      ? `${message.contact.first_name || ''} ${message.contact.last_name || ''}`.trim()
      : `${message.from.first_name || ''} ${message.from.last_name || ''}`.trim();
    state.data.firstName = message.from.first_name || '';
    state.data.username = message.from.username ? message.from.username.toLowerCase() : '';
    state.step = 'AWAITING_PASSWORD';
    await storage.setUserState(userId, state);

    await sendMessage(
      chatId,
      `✅ Telefon raqamingiz qabul qilindi: <b>${escapeHtml(phone)}</b>\n\n` +
      `🔐 Endi saytga kirish uchun o'zingizga <b>parol o'rnating</b> (kamida 4 ta belgi yozing):`,
      { reply_markup: { remove_keyboard: true } }
    );
    return;
  }

  // Handle Password Input (Registration)
  if (state.step === 'AWAITING_PASSWORD') {
    if (!text || text.length < 4) {
      await sendMessage(chatId, `⚠️ Parol kamida <b>4 ta</b> belgidan iborat bo'lishi kerak. Qaytadan kiriting:`);
      return;
    }

    state.tempPassword = text;
    state.step = 'AWAITING_CONFIRMATION';
    await storage.setUserState(userId, state);

    const displayName = state.data.contactName || state.data.firstName || 'Abituriyent';
    const tgUsername = state.data.username ? `@${state.data.username}` : "(username yo'q)";

    const confirmMsg =
      `📋 <b>Ro'yxatdan o'tish ma'lumotlaringiz:</b>\n\n` +
      `👤 <b>Ism-sharif:</b> ${escapeHtml(displayName)}\n` +
      `📱 <b>Telefon raqam:</b> <code>${escapeHtml(state.data.phone)}</code>\n` +
      `✈️ <b>Telegram:</b> ${escapeHtml(tgUsername)}\n` +
      `🔑 <b>Parol:</b> <code>${escapeHtml(text)}</code>\n\n` +
      `Tasdiqlash tugmasini bosing:`;

    await sendMessage(chatId, confirmMsg, {
      reply_markup: {
        inline_keyboard: [
          [{ text: "✅ Ro'yxatdan o'tishni tasdiqlayman", callback_data: 'confirm_registration' }],
          [{ text: '❌ Bekor qilish / Qaytadan boshlash', callback_data: 'cancel_registration' }]
        ]
      }
    });
    return;
  }

  // Smart fallback: if user sends a payment receipt photo or PDF even when state reset/IDLE, attach & forward it!
  const hasPhoto = Array.isArray(message.photo) && message.photo.length > 0;
  const docMime = (message.document && message.document.mime_type ? message.document.mime_type : '').toLowerCase();
  const hasValidDoc = Boolean(message.document && message.document.file_id && (docMime.startsWith('image/') || docMime === 'application/pdf'));

  if (hasPhoto || hasValidDoc) {
    const fileId = hasPhoto ? message.photo[message.photo.length - 1].file_id : message.document.file_id;
    const proofType = hasPhoto ? 'photo' : 'document';
    const orders = await loadProOrders();
    const userDigits = existingUser ? normalizePhoneDigits(existingUser.phone) : '';
    const tgUname = (message.from.username || '').toLowerCase();

    let order = orders.slice().reverse().find(o => {
      if (o.status !== 'pending' && o.status !== 'rejected') return false;
      const oDigits = normalizePhoneDigits(o.phone);
      return (
        Number(o.telegramId) === Number(userId) ||
        Number(o.telegramChatId) === Number(chatId) ||
        (tgUname && o.telegramUsername && o.telegramUsername.toLowerCase() === tgUname) ||
        (userDigits && oDigits && (oDigits === userDigits || oDigits.endsWith(userDigits) || userDigits.endsWith(oDigits)))
      );
    });

    if (!order) {
      const settings = await loadProSettings();
      const fallbackName = (existingUser && existingUser.name) || `${message.from.first_name || ''} ${message.from.last_name || ''}`.trim() || 'Abituriyent';
      const fallbackPhone = (existingUser && existingUser.phone) || (tgUname ? `@${tgUname}` : `TG:${userId}`);
      order = {
        id: createOrderId(),
        name: fallbackName,
        phone: fallbackPhone,
        username: (existingUser && existingUser.username) || tgUname,
        telegramId: userId,
        telegramChatId: chatId,
        telegramUsername: message.from.username || '',
        score: 0,
        subject: 'all',
        tariff: '30_kun',
        amount: settings.price || 29000,
        status: 'pending',
        createdAt: new Date().toISOString(),
        proofFileId: null,
        proofType: null,
        proofReceivedAt: null,
        confirmedAt: null,
        expiresAt: null
      };
      orders.push(order);
    }

    order.status = 'checking';
    order.proofFileId = fileId;
    order.proofType = proofType;
    order.proofReceivedAt = new Date().toISOString();
    order.telegramId = userId;
    order.telegramChatId = chatId;
    if (message.from.username) order.telegramUsername = message.from.username;
    await saveProOrders(orders);
    await storage.deleteUserState(userId);

    await sendMessage(
      chatId,
      `✅ <b>Chek qabul qilindi!</b>\n\n` +
      `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
      `⏳ Administrator tekshiruvidan so'ng Compass PRO avtomatik faollashadi!`,
      { reply_markup: { remove_keyboard: true } }
    );
    await notifyAdminsWithProof(order, fileId, proofType);
    return;
  }

  // Fallback for general messages
  if (existingUser) {
    await sendUserProfileMenu(chatId, existingUser);
  } else {
    await sendMainMenu(chatId, message.from.first_name || '', existingUser);
  }
}

/**
 * Handle Callback Query
 */
async function handleCallbackQuery(cb) {
  const userId = cb.from.id;
  const chatId = cb.message.chat.id;
  const action = cb.data || '';
  const adminIds = await getAdminIds();
  const isAdmin = adminIds.includes(Number(userId));

  const users = await loadUsers();
  const existingUser = users.find(u => Number(u.telegramId) === Number(userId));

  if (action === 'main_menu') {
    await storage.deleteUserState(userId);
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    await sendMainMenu(chatId, cb.from.first_name || '', existingUser);
    return;
  }

  if (action === 'pro_status') {
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    await sendProStatusSummary(chatId, userId, existingUser);
    return;
  }

  if (action === 'pro_buy') {
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    if (existingUser) {
      await sendMessage(
        chatId,
        `💳 <b>Compass PRO Buyurtma</b>\n\n` +
        `Sizning profilingiz: <b>${escapeHtml(existingUser.name)}</b> (<code>${escapeHtml(existingUser.phone)}</code>)\n` +
        `Tezkor buyurtma yaratilsinmi?`,
        {
          reply_markup: {
            inline_keyboard: [
              [{ text: '✅ Ha, shu ma\'lumotlar bilan davom etish', callback_data: 'pro_quick_order' }],
              [{ text: '✏️ Boshqa ism/raqam kiritish', callback_data: 'pro_custom_order' }]
            ]
          }
        }
      );
    } else {
      await storage.setUserState(userId, { step: 'AWAITING_PRO_NAME', data: {} });
      await sendMessage(chatId, `👤 Compass PRO uchun <b>ism va familiyangizni</b> yozing:`, {
        reply_markup: {
          keyboard: [[{ text: '❌ Buyurtmani bekor qilish' }]],
          resize_keyboard: true,
          one_time_keyboard: true
        }
      });
    }
    return;
  }

  if (action === 'pro_quick_order') {
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    if (!existingUser) {
      await storage.setUserState(userId, { step: 'AWAITING_PRO_NAME', data: {} });
      await sendMessage(chatId, `👤 Ism va familiyangizni yozing:`);
      return;
    }
    await createProOrderAndPromptProof({
      chatId,
      userId,
      username: cb.from.username || existingUser.username || '',
      name: existingUser.name,
      phone: existingUser.phone
    });
    return;
  }

  if (action === 'pro_custom_order') {
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    await storage.setUserState(userId, { step: 'AWAITING_PRO_NAME', data: {} });
    await sendMessage(chatId, `👤 Compass PRO uchun <b>ism va familiyangizni</b> yozing:`, {
      reply_markup: {
        keyboard: [[{ text: '❌ Buyurtmani bekor qilish' }]],
        resize_keyboard: true,
        one_time_keyboard: true
      }
    });
    return;
  }

  if (action.startsWith('retry_pro:')) {
    const orderId = action.split(':')[1];
    const orders = await loadProOrders();
    const order = orders.find(item => item.id === orderId);
    if (!order) {
      await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: 'Buyurtma topilmadi', show_alert: true });
      return;
    }
    if (order.status === 'active') {
      await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: 'Bu buyurtma allaqachon faol!', show_alert: true });
      return;
    }
    order.status = 'pending';
    order.telegramId = userId;
    order.telegramChatId = chatId;
    await saveProOrders(orders);

    await storage.setUserState(userId, { step: 'AWAITING_PRO_PROOF', data: { orderId: order.id } });
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    await sendProPaymentInstructions(chatId, order);
    return;
  }

  if (action === 'pro_profile') {
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    if (existingUser) {
      await sendUserProfileMenu(chatId, existingUser);
    } else {
      await storage.setUserState(userId, {
        step: 'AWAITING_CONTACT',
        data: {
          telegramId: userId,
          firstName: cb.from.first_name || '',
          lastName: cb.from.last_name || '',
          username: cb.from.username ? cb.from.username.toLowerCase() : ''
        }
      });
      await sendMessage(chatId, `Ro'yxatdan o'tish uchun telefon raqamingizni yuboring:`, {
        reply_markup: {
          keyboard: [[{ text: '📱 Telefon raqamni yuborish', request_contact: true }]],
          resize_keyboard: true,
          one_time_keyboard: true
        }
      });
    }
    return;
  }

  if (action === 'cancel_pro_order') {
    await storage.deleteUserState(userId);
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: 'Buyurtma bekor qilindi' });
    await sendMessage(chatId, `Buyurtma bekor qilindi. Qayta boshlash uchun /start yuboring.`, {
      reply_markup: { remove_keyboard: true }
    });
    return;
  }

  if (action.startsWith('pro_confirm:') || action.startsWith('pro_reject:')) {
    if (!isAdmin) {
      await callTelegram('answerCallbackQuery', {
        callback_query_id: cb.id,
        text: 'Bu tugmalar faqat administrator uchun',
        show_alert: true
      });
      return;
    }

    const parts = action.split(':');
    const orderId = parts[1];
    const orders = await loadProOrders();
    let order = orders.find(item => item.id === orderId);
    if (!order) {
      try {
        const adminBot = require('./admin-bot.js');
        if (typeof adminBot.reconstructOrderFromMessage === 'function') {
          order = await adminBot.reconstructOrderFromMessage(orderId, cb.message, users);
          orders.push(order);
        }
      } catch {}
    }
    if (!order) {
      await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: 'Buyurtma topilmadi', show_alert: true });
      return;
    }

    if (action.startsWith('pro_confirm:')) {
      const days = Math.max(1, Number(parts[2] || 30));
      const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
      order.status = 'active';
      order.confirmedAt = new Date().toISOString();
      order.expiresAt = expiresAt;
      order.confirmedBy = userId;
      await saveProOrders(orders);

      await linkOrderProToUser(order, days);

      await callTelegram('answerCallbackQuery', {
        callback_query_id: cb.id,
        text: `Compass PRO tasdiqlandi (${days} kun)!`,
        show_alert: true
      });
      await callTelegram('editMessageCaption', {
        chat_id: chatId,
        message_id: cb.message.message_id,
        caption:
          `✅ <b>Compass PRO TASDIQLANDI</b>\n\n` +
          `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
          `👤 Mijoz: ${escapeHtml(order.name)} (${escapeHtml(order.phone)})\n` +
          `📅 Muddat: ${days} kun (${new Date(expiresAt).toLocaleDateString('uz-UZ')} gacha)`,
        parse_mode: 'HTML'
      });

      await notifyProApproved(order);
    } else {
      order.status = 'rejected';
      order.rejectedAt = new Date().toISOString();
      order.rejectedBy = userId;
      order.rejectReason = order.rejectReason || 'Chek tasdiqlanmadi';
      await saveProOrders(orders);

      await callTelegram('answerCallbackQuery', {
        callback_query_id: cb.id,
        text: 'Chek rad etildi',
        show_alert: true
      });
      await callTelegram('editMessageCaption', {
        chat_id: chatId,
        message_id: cb.message.message_id,
        caption:
          `❌ <b>Chek RAD ETILDI</b>\n\n` +
          `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
          `👤 Mijoz: ${escapeHtml(order.name)}`,
        parse_mode: 'HTML'
      });

      await notifyProRejected(order, order.rejectReason);
    }
    return;
  }

  if (action === 'cancel_edit') {
    await storage.deleteUserState(userId);
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: 'Bekor qilindi' });
    if (existingUser) await sendUserProfileMenu(chatId, existingUser);
    return;
  }

  if (action === 'edit_password') {
    await storage.setUserState(userId, { step: 'EDITING_PASSWORD' });
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    await sendMessage(chatId, `🔐 <b>Parolni o'zgartirish</b>\n\nYangi parolingizni yozib yuboring (kamida 4 ta belgi):`, {
      reply_markup: { inline_keyboard: [[{ text: '❌ Bekor qilish', callback_data: 'cancel_edit' }]] }
    });
    return;
  }

  if (action === 'edit_username') {
    await storage.setUserState(userId, { step: 'EDITING_USERNAME' });
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    await sendMessage(chatId, `✏️ <b>Login (username)ni o'zgartirish</b>\n\nYangi loginingizni yozib yuboring (kamida 3 ta belgi):`, {
      reply_markup: { inline_keyboard: [[{ text: '❌ Bekor qilish', callback_data: 'cancel_edit' }]] }
    });
    return;
  }

  if (action === 'cancel_registration') {
    await storage.deleteUserState(userId);
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: 'Bekor qilindi' });
    await sendMessage(chatId, "❌ Ro'yxatdan o'tish bekor qilindi. Qaytadan boshlash uchun /start bosing.");
    return;
  }

  if (action === 'confirm_registration') {
    const state = await storage.getUserState(userId);
    if (!state || !state.data || !state.tempPassword) {
      await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: '⚠️ Sessiya muddati tugagan' });
      await sendMessage(chatId, '⚠️ Sessiya muddati tugagan. Iltimos, /start bosing.');
      return;
    }

    await callTelegram('answerCallbackQuery', {
      callback_query_id: cb.id,
      text: '✅ Tasdiqlandi, xush kelibsiz!',
      show_alert: true
    });

    const displayName = state.data.contactName || state.data.firstName || 'Abituriyent';
    const cleanUsername = state.data.username || `user_${userId}`;
    const phone = state.data.phone;

    const existingIdx = users.findIndex(u =>
      Number(u.telegramId) === Number(userId) ||
      (phone && normalizePhoneDigits(u.phone) === normalizePhoneDigits(phone))
    );

    const prevPro = existingIdx !== -1 ? users[existingIdx].pro : null;
    const allOrders = await loadProOrders();
    const userRecord = {
      id: `tg_${userId}`,
      name: displayName,
      username: cleanUsername,
      phone: phone,
      password: state.tempPassword,
      telegramId: userId,
      registeredAt: new Date().toISOString(),
      source: 'telegram_bot',
      pro: prevPro || findActiveProForUser({ telegramId: userId, phone, username: cleanUsername }, allOrders) || null
    };

    if (existingIdx !== -1) {
      users[existingIdx] = { ...users[existingIdx], ...userRecord };
    } else {
      users.push(userRecord);
    }
    await saveUsers(users);

    if (state.sessionToken) {
      await storage.setWebAuthSession(state.sessionToken, {
        status: 'approved',
        createdAt: Date.now(),
        user: {
          id: userRecord.id,
          name: displayName,
          username: cleanUsername,
          phone: phone,
          telegramId: userId,
          pro: userRecord.pro || null
        }
      });
    }

    await storage.deleteUserState(userId);

    try {
      await callTelegram('editMessageReplyMarkup', {
        chat_id: chatId,
        message_id: cb.message.message_id,
        reply_markup: { inline_keyboard: [] }
      });
    } catch {}

    const successMsg =
      `✅ <b>Tasdiqlandi, xush kelibsiz!</b> 🎓\n\n` +
      `Siz <b>StudentCompass</b> platformasida muvaffaqiyatli ro'yxatdan o'tdingiz.\n\n` +
      `📋 <b>Sizning ma'lumotlaringiz:</b>\n` +
      `👤 <b>Login:</b> <code>${escapeHtml(cleanUsername)}</code> yoki <code>${escapeHtml(phone)}</code>\n` +
      `🔑 <b>Parol:</b> <code>${escapeHtml(userRecord.password)}</code>\n\n` +
      `Endi saytga kirishingiz yoki pastdagi tugmalar orqali tahrirlashingiz mumkin:`;

    const siteUrl = getPublicSiteUrl();
    const keyboard = [
      [
        { text: "✏️ Parolni o'zgartirish", callback_data: 'edit_password' },
        { text: "✏️ Loginni o'zgartirish", callback_data: 'edit_username' }
      ],
      [{ text: '💳 Compass PRO olish', callback_data: 'pro_buy' }],
      [
        { text: '🎯 Ball Prognozi', url: `${siteUrl}/prognosis.html` },
        { text: '🌐 Saytga kirish', url: siteUrl }
      ]
    ];

    await sendMessage(chatId, successMsg, {
      reply_markup: { inline_keyboard: keyboard }
    });
  }
}

async function notifyProApproved(order) {
  const targetChat = order.telegramChatId || order.telegramId;
  if (!targetChat) return;
  const expiresAt = order.expiresAt;
  const siteUrl = getPublicSiteUrl();

  await sendMessage(
    targetChat,
    `🎁 <b>Compass PRO faol qilindi!</b>\n\n` +
    `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
    `⏰ Tugash muddati: <b>${expiresAt ? new Date(expiresAt).toLocaleString('uz-UZ') : 'Faol'}</b>\n\n` +
    `✅ Saytdagi "Ball Prognozi" bo'limiga kirsangiz, barcha 5 bosqichli PRO tahlil va PDF hisobot avtomatik ochiladi!`,
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: '🎯 PRO Hisobotni Saytda Ochish', url: `${siteUrl}/prognosis.html` }],
          [{ text: '🌐 Asosiy Saytga Kirish', url: siteUrl }]
        ]
      }
    }
  );
}

async function notifyProRejected(order, reason) {
  const targetChat = order.telegramChatId || order.telegramId;
  if (!targetChat) return;
  await sendMessage(
    targetChat,
    `❌ <b>To'lov cheki tasdiqlanmadi</b>\n\n` +
    `🆔 Buyurtma: <code>${escapeHtml(order.id)}</code>\n` +
    `💬 Sabab: <i>${escapeHtml(reason || 'Chek aniq ko\'rinmadi yoki summa mos emas')}</i>\n\n` +
    `Qaytadan aniq chek yuborish uchun pastdagi tugmani bosing:`,
    {
      reply_markup: {
        inline_keyboard: [[{ text: '📷 Qayta chek yuborish', callback_data: `retry_pro:${order.id}` }]]
      }
    }
  );
}

async function fetchTelegramFileBuffer(fileId) {
  if (!fileId) return null;
  const info = await callTelegram('getFile', { file_id: fileId });
  if (!info.ok || !info.result || !info.result.file_path) return null;
  const filePath = info.result.file_path;
  const fileUrl = `https://api.telegram.org/file/bot${BOT_TOKEN}/${filePath}`;
  const res = await fetch(fileUrl);
  if (!res.ok) return null;
  const arrayBuf = await res.arrayBuffer();
  return {
    buffer: Buffer.from(arrayBuf),
    filePath,
    contentType: res.headers.get('content-type') || ''
  };
}

/**
 * Long Polling loop for receiving Telegram updates
 */
let lastUpdateId = 0;
let isPolling = false;
let pollingStatus = {
  mode: 'idle',
  startedAt: null,
  lastPollAt: null,
  lastError: null,
  updatesProcessed: 0,
  requestInProgress: false,
  botUsername: botUsernameCache
};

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

async function registerCustomerWebhook(baseUrl) {
  const hookUrl = `${baseUrl.replace(/\/$/, '')}/api/tg-webhook/customer`;
  await initializeBotMetadata(true);
  const res = await callTelegram('setWebhook', { url: hookUrl });
  if (res.ok) {
    pollingStatus.mode = 'webhook';
    pollingStatus.startedAt = pollingStatus.startedAt || new Date().toISOString();
    pollingStatus.lastError = null;
  }
  return { ok: Boolean(res.ok), hookUrl, username: botUsernameCache, description: res.description || null };
}

async function initializeBotMetadata(useWebhook = false) {
  const me = await callTelegram('getMe');
  if (me.ok && me.result && me.result.username) {
    botUsernameCache = me.result.username;
    pollingStatus.botUsername = botUsernameCache;
  }
  if (!useWebhook) {
    await callTelegram('deleteWebhook', { drop_pending_updates: false });
  }
  await callTelegram('setMyCommands', {
    commands: [
      { command: 'start', description: 'Asosiy menyu va ro\'yxatdan o\'tish' },
      { command: 'pro', description: 'Compass PRO olish' },
      { command: 'status', description: 'PRO buyurtmalar holati' },
      { command: 'profile', description: 'Profil, login va parol' },
      { command: 'site', description: 'Sayt va bo\'limlarga kirish' },
      { command: 'help', description: 'Yordam va buyruqlar' }
    ]
  });
  await callTelegram('setChatMenuButton', {
    menu_button: {
      type: 'web_app',
      text: '🌐 Saytni ochish',
      web_app: { url: getPublicSiteUrl() }
    }
  });
}

async function startPolling() {
  if (isPolling) return;
  const webhookBase = getWebhookBaseUrl();
  if (webhookBase) {
    pollingStatus.mode = 'webhook';
    pollingStatus.startedAt = new Date().toISOString();
    await initializeBotMetadata(true);
    const hookUrl = `${webhookBase}/api/tg-webhook/customer`;
    const res = await callTelegram('setWebhook', { url: hookUrl });
    if (res.ok) {
      pollingStatus.lastError = null;
      console.log(`🤖 StudentCompass Customer Bot webhook active: ${hookUrl}`);
      return;
    }
    console.warn('Customer webhook registration failed, falling back to polling:', res.description);
  }

  isPolling = true;
  pollingStatus.mode = 'polling';
  pollingStatus.startedAt = new Date().toISOString();
  console.log('🤖 StudentCompass Telegram Bot polling started...');

  await initializeBotMetadata(false);

  while (isPolling) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);
    pollingStatus.requestInProgress = true;
    try {
      const res = await fetch(`${TG_API}/getUpdates?offset=${lastUpdateId + 1}&timeout=30`, {
        signal: controller.signal
      });
      const data = await res.json();
      pollingStatus.lastPollAt = new Date().toISOString();
      pollingStatus.requestInProgress = false;

      if (data.ok && Array.isArray(data.result)) {
        pollingStatus.lastError = null;
        for (const update of data.result) {
          lastUpdateId = update.update_id;
          pollingStatus.updatesProcessed += 1;
          await handleUpdate(update);
        }
      } else {
        const desc = data.description || 'Unknown Telegram polling error';
        pollingStatus.lastError = desc;
        console.error(`Telegram polling rejected: ${desc}`);
        const backoff = desc.toLowerCase().includes('conflict') ? 5000 : 2500;
        await new Promise(r => setTimeout(r, backoff));
      }
    } catch (err) {
      pollingStatus.lastPollAt = new Date().toISOString();
      pollingStatus.requestInProgress = false;
      pollingStatus.lastError = err.name === 'AbortError' ? 'Telegram polling timed out' : err.message;
      console.error('Telegram polling connection error:', err.message);
      await new Promise(r => setTimeout(r, 3000));
    } finally {
      clearTimeout(timeout);
    }
  }
  pollingStatus.requestInProgress = false;
}

function stopPolling() {
  isPolling = false;
}

module.exports = {
  startPolling,
  stopPolling,
  registerCustomerWebhook,
  getWebhookBaseUrl,
  loadUsers,
  saveUsers,
  loadProOrders,
  saveProOrders,
  loadProSettings,
  saveProSettings: storage.saveProSettingsRaw,
  getAdminIds,
  linkOrderProToUser,
  findActiveProForUser,
  getWebAuthSession: storage.getWebAuthSession,
  setWebAuthSession: storage.setWebAuthSession,
  pruneExpiredWebAuthSessions: storage.pruneExpiredWebAuthSessions,
  notifyProApproved,
  notifyProRejected,
  fetchTelegramFileBuffer,
  handleUpdate,
  recordWebhookUpdate: () => {
    pollingStatus.updatesProcessed += 1;
    pollingStatus.lastPollAt = new Date().toISOString();
  },
  getBotUsername: () => botUsernameCache,
  getPollingStatus: () => ({ ...pollingStatus })
};
