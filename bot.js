/**
 * StudentCompass — Telegram Bot Authentication & Profile Management Service
 * Runs on native Node.js (v18+) without third-party dependencies.
 */

const fs = require('fs');
const path = require('path');

const BOT_TOKEN = '9252293055:AAHcAaRJGAD9NpVvArZOpT_17vSDskQHeOA';
const TG_API = `https://api.telegram.org/bot${BOT_TOKEN}`;
const USERS_FILE = path.join(__dirname, 'users.json');

// In-memory conversation states: telegramId -> { step, data, tempPassword, sessionToken }
const userStates = new Map();

// Active web sessions waiting for Telegram auth: sessionToken -> { status: 'pending'|'approved', user: ... }
const webAuthSessions = new Map();

function loadUsers() {
  try {
    if (!fs.existsSync(USERS_FILE)) {
      fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2), 'utf-8');
      return [];
    }
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error('Error loading users.json:', err);
    return [];
  }
}

function saveUsers(users) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving users.json:', err);
  }
}

async function callTelegram(method, payload) {
  try {
    const res = await fetch(`${TG_API}/${method}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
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
  if (!str) return '';
  return str.toString()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Display User Profile Menu with Edit options
 */
async function sendUserProfileMenu(chatId, user) {
  const msg = `👤 <b>Abituriyent Profili:</b>\n` +
    `━━━━━━━━━━━━━━━━━━━━\n` +
    `📌 <b>Ism-sharif:</b> ${escapeHtml(user.name)}\n` +
    `📱 <b>Telefon raqam:</b> <code>${escapeHtml(user.phone)}</code>\n` +
    `🔗 <b>Login (username):</b> <code>${escapeHtml(user.username)}</code>\n` +
    `🔑 <b>Parol:</b> <code>${escapeHtml(user.password)}</code>\n` +
    `━━━━━━━━━━━━━━━━━━━━\n\n` +
    `Quyidagi tugmalar orqali ma'lumotlaringizni tahrirlashingiz mumkin:`;

  await sendMessage(chatId, msg, {
    reply_markup: {
      inline_keyboard: [
        [
          { text: "✏️ Parolni o'zgartirish", callback_data: "edit_password" },
          { text: "✏️ Loginni o'zgartirish", callback_data: "edit_username" }
        ],
        [
          { text: "🌐 StudentCompass Saytiga Kirish", url: "http://localhost:3000" }
        ]
      ]
    }
  });
}

/**
 * Handle incoming updates from Telegram
 */
async function handleUpdate(update) {
  // Handle callback queries (Inline button clicks)
  if (update.callback_query) {
    await handleCallbackQuery(update.callback_query);
    return;
  }

  const message = update.message;
  if (!message || !message.from) return;

  const chatId = message.chat.id;
  const userId = message.from.id;
  const text = message.text ? message.text.trim() : '';

  let state = userStates.get(userId) || { step: 'IDLE', data: {} };
  const users = loadUsers();
  const existingUser = users.find(u => u.telegramId === userId);

  // Handle /start command
  if (text.startsWith('/start')) {
    const parts = text.split(' ');
    let sessionToken = null;
    if (parts.length > 1 && parts[1].startsWith('auth_')) {
      sessionToken = parts[1];
    }

    // If user is already registered:
    if (existingUser) {
      if (sessionToken) {
        // Approve web session instantly!
        webAuthSessions.set(sessionToken, {
          status: 'approved',
          user: {
            name: existingUser.name,
            username: existingUser.username,
            phone: existingUser.phone,
            telegramId: existingUser.telegramId
          }
        });
        await sendMessage(chatId, `✅ <b>Tasdiqlandi, xush kelibsiz!</b>\n\nSaytga kirishingiz tasdiqlandi. Brauzeringizga qaytishingiz mumkin! 🚀`);
      }
      await sendUserProfileMenu(chatId, existingUser);
      return;
    }

    // New Registration Flow
    userStates.set(userId, {
      step: 'AWAITING_CONTACT',
      sessionToken: sessionToken,
      data: {
        telegramId: userId,
        firstName: message.from.first_name || '',
        lastName: message.from.last_name || '',
        username: message.from.username ? message.from.username.toLowerCase() : ''
      }
    });

    const greeting = `Assalomu alaykum, <b>${escapeHtml(message.from.first_name || 'Abituriyent')}</b>! 🎓\n\n` +
      `<b>StudentCompass</b> — O'zbekiston OTMlari qabul platformasiga xush kelibsiz!\n\n` +
      `Ro'yxatdan o'tish uchun pastdagi <b>«📱 Telefon raqamni yuborish»</b> tugmasini bosing:`;

    await sendMessage(chatId, greeting, {
      reply_markup: {
        keyboard: [
          [{ text: '📱 Telefon raqamni yuborish', request_contact: true }]
        ],
        resize_keyboard: true,
        one_time_keyboard: true
      }
    });
    return;
  }

  // Handle /profile or /menu
  if (text === '/profile' || text === '/menu') {
    if (existingUser) {
      await sendUserProfileMenu(chatId, existingUser);
    } else {
      await sendMessage(chatId, `Siz hali ro'yxatdan o'tmagansiz. Ro'yxatdan o'tish uchun /start buyrug'ini yuboring.`);
    }
    return;
  }

  // Handle /password shortcut
  if (text === '/password') {
    if (!existingUser) {
      await sendMessage(chatId, `Avval ro'yxatdan o'ting: /start`);
      return;
    }
    userStates.set(userId, { step: 'EDITING_PASSWORD' });
    await sendMessage(chatId, `🔐 <b>Yangi parolni kiriting:</b>\n\nIltimos, yangi parolingizni yozib yuboring (kamida 4 ta belgi):`, {
      reply_markup: {
        inline_keyboard: [[{ text: "❌ Bekor qilish", callback_data: "cancel_edit" }]]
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
    userStates.set(userId, { step: 'EDITING_USERNAME' });
    await sendMessage(chatId, `✏️ <b>Yangi login (username)ni kiriting:</b>\n\nKamida 3 ta belgi, faqat lotin harflari va raqamlar (masalan: <i>alisher_dev</i>):`, {
      reply_markup: {
        inline_keyboard: [[{ text: "❌ Bekor qilish", callback_data: "cancel_edit" }]]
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

    const uIdx = users.findIndex(u => u.telegramId === userId);
    if (uIdx !== -1) {
      users[uIdx].password = text;
      saveUsers(users);
      userStates.delete(userId);

      await sendMessage(chatId, `✅ <b>Parolingiz muvaffaqiyatli o'zgartirildi!</b>\n\nYangi parol: <code>${escapeHtml(text)}</code>\n\nEndi saytga ushbu yangi parol bilan kirishingiz mumkin.`);
      await sendUserProfileMenu(chatId, users[uIdx]);
    } else {
      userStates.delete(userId);
      await sendMessage(chatId, `Foydalanuvchi topilmadi. Qaytadan ro'yxatdan o'tish uchun /start bosing.`);
    }
    return;
  }

  // Handle Username Edit State
  if (state.step === 'EDITING_USERNAME') {
    const cleanUser = text.toLowerCase().replace(/^@/, '');
    if (cleanUser.length < 3 || !/^[a-zA-Z0-9_.-]+$/.test(cleanUser)) {
      await sendMessage(chatId, `⚠️ Login kamida 3 ta belgidan iborat bo'lishi va faqat lotin harflari, raqamlar hamda _ belgisidan iborat bo'lishi kerak. Qaytadan yozing:`);
      return;
    }

    const isTaken = users.some(u => u.telegramId !== userId && (u.username || '').toLowerCase() === cleanUser);
    if (isTaken) {
      await sendMessage(chatId, `⚠️ <code>${escapeHtml(cleanUser)}</code> logini allaqachon band! Iltimos, boshqa login yozing:`);
      return;
    }

    const uIdx = users.findIndex(u => u.telegramId === userId);
    if (uIdx !== -1) {
      users[uIdx].username = cleanUser;
      saveUsers(users);
      userStates.delete(userId);

      await sendMessage(chatId, `✅ <b>Loginingiz muvaffaqiyatli o'zgartirildi!</b>\n\nYangi login: <code>${escapeHtml(cleanUser)}</code>\n\nEndi saytga ushbu yangi login bilan kirishingiz mumkin.`);
      await sendUserProfileMenu(chatId, users[uIdx]);
    } else {
      userStates.delete(userId);
      await sendMessage(chatId, `Foydalanuvchi topilmadi. Qaytadan ro'yxatdan o'tish uchun /start bosing.`);
    }
    return;
  }

  // Handle Contact Received (Registration)
  if (message.contact) {
    let phone = message.contact.phone_number;
    if (!phone.startsWith('+')) phone = '+' + phone;

    state.data = state.data || {};
    state.data.phone = phone;
    state.data.contactName = `${message.contact.first_name || ''} ${message.contact.last_name || ''}`.trim();
    state.data.firstName = message.from.first_name || '';
    state.data.username = message.from.username ? message.from.username.toLowerCase() : '';
    state.step = 'AWAITING_PASSWORD';
    userStates.set(userId, state);

    await sendMessage(chatId, 
      `✅ Telefon raqamingiz qabul qilindi: <b>${escapeHtml(phone)}</b>\n\n` +
      `🔐 Endi saytga kirish uchun o'zingizga <b>parol o'rnating</b> (kamida 4 ta belgi yozing):`,
      {
        reply_markup: { remove_keyboard: true }
      }
    );
    return;
  }

  // Handle Password Input (Registration)
  if (state.step === 'AWAITING_PASSWORD') {
    if (!text || text.length < 4) {
      await sendMessage(chatId, `⚠️ Parol kamida <b>4 ta</b> belgidan iborat bo'lishi kerak. Iltimos, qaytadan kiriting:`);
      return;
    }

    state.tempPassword = text;
    state.step = 'AWAITING_CONFIRMATION';
    userStates.set(userId, state);

    const displayName = state.data.contactName || state.data.firstName || 'Abituriyent';
    const tgUsername = state.data.username ? `@${state.data.username}` : "(username yo'q)";

    const confirmMsg = `📋 <b>Ro'yxatdan o'tish ma'lumotlaringiz:</b>\n\n` +
      `👤 <b>Ism-sharif:</b> ${escapeHtml(displayName)}\n` +
      `📱 <b>Telefon raqam:</b> <code>${escapeHtml(state.data.phone)}</code>\n` +
      `✈️ <b>Telegram:</b> ${escapeHtml(tgUsername)}\n` +
      `🔑 <b>O'rnatilgan parol:</b> <code>${escapeHtml(text)}</code>\n\n` +
      `Ma'lumotlaringiz to'g'ri bo'lsa, tasdiqlash tugmasini bosing:`;

    await sendMessage(chatId, confirmMsg, {
      reply_markup: {
        inline_keyboard: [
          [
            { text: "✅ Ro'yxatdan o'tishni tasdiqlayman", callback_data: "confirm_registration" }
          ],
          [
            { text: "❌ Bekor qilish / Qaytadan boshlash", callback_data: "cancel_registration" }
          ]
        ]
      }
    });
    return;
  }

  // Fallback for general messages
  if (existingUser) {
    await sendUserProfileMenu(chatId, existingUser);
  } else {
    await sendMessage(chatId, `Ro'yxatdan o'tishni boshlash uchun /start buyrug'ini bosing.`);
  }
}

/**
 * Handle Callback Query
 */
async function handleCallbackQuery(cb) {
  const userId = cb.from.id;
  const chatId = cb.message.chat.id;
  const action = cb.data;

  const users = loadUsers();
  const existingUser = users.find(u => u.telegramId === userId);

  if (action === 'cancel_edit') {
    userStates.delete(userId);
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: "Bekor qilindi" });
    if (existingUser) {
      await sendUserProfileMenu(chatId, existingUser);
    }
    return;
  }

  if (action === 'edit_password') {
    userStates.set(userId, { step: 'EDITING_PASSWORD' });
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    await sendMessage(chatId, `🔐 <b>Parolni o'zgartirish</b>\n\nIltimos, yangi parolingizni yozib yuboring (kamida 4 ta belgi):`, {
      reply_markup: {
        inline_keyboard: [[{ text: "❌ Bekor qilish", callback_data: "cancel_edit" }]]
      }
    });
    return;
  }

  if (action === 'edit_username') {
    userStates.set(userId, { step: 'EDITING_USERNAME' });
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id });
    await sendMessage(chatId, `✏️ <b>Login (username)ni o'zgartirish</b>\n\nIltimos, yangi loginingizni yozib yuboring (kamida 3 ta belgi, faqat lotin harflari va raqamlar):\n<i>Masalan: jasur_2026</i>`, {
      reply_markup: {
        inline_keyboard: [[{ text: "❌ Bekor qilish", callback_data: "cancel_edit" }]]
      }
    });
    return;
  }

  if (action === 'cancel_registration') {
    userStates.delete(userId);
    await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: "Bekor qilindi" });
    await sendMessage(chatId, "❌ Ro'yxatdan o'tish bekor qilindi. Qaytadan boshlash uchun /start bosing.");
    return;
  }

  if (action === 'confirm_registration') {
    const state = userStates.get(userId);
    if (!state || !state.data || !state.tempPassword) {
      await callTelegram('answerCallbackQuery', { callback_query_id: cb.id, text: "⚠️ Sessiya muddati tugagan" });
      await sendMessage(chatId, "⚠️ Sessiya muddati tugagan. Iltimos, /start bosing.");
      return;
    }

    // Alert popup: "✅ Tasdiqlandi, xush kelibsiz!"
    await callTelegram('answerCallbackQuery', { 
      callback_query_id: cb.id, 
      text: "✅ Tasdiqlandi, xush kelibsiz!", 
      show_alert: true 
    });

    const displayName = state.data.contactName || state.data.firstName || 'Abituriyent';
    const cleanUsername = state.data.username || `user_${userId}`;
    const phone = state.data.phone;

    const existingIdx = users.findIndex(u => u.telegramId === userId || u.phone === phone);

    const userRecord = {
      id: `tg_${userId}`,
      name: displayName,
      username: cleanUsername,
      phone: phone,
      password: state.tempPassword,
      telegramId: userId,
      registeredAt: new Date().toISOString(),
      source: 'telegram_bot'
    };

    if (existingIdx !== -1) {
      users[existingIdx] = { ...users[existingIdx], ...userRecord };
    } else {
      users.push(userRecord);
    }

    saveUsers(users);

    if (state.sessionToken) {
      webAuthSessions.set(state.sessionToken, {
        status: 'approved',
        user: {
          name: displayName,
          username: cleanUsername,
          phone: phone,
          telegramId: userId
        }
      });
    }

    userStates.delete(userId);

    const successMsg = `✅ <b>Tasdiqlandi, xush kelibsiz!</b> 🎓\n\n` +
      `Siz <b>StudentCompass</b> platformasida muvaffaqiyatli ro'yxatdan o'tdingiz.\n\n` +
      `📋 <b>Sizning ma'lumotlaringiz:</b>\n` +
      `👤 <b>Login:</b> <code>${escapeHtml(cleanUsername)}</code> yoki <code>${escapeHtml(phone)}</code>\n` +
      `🔑 <b>Parol:</b> <code>${escapeHtml(userRecord.password)}</code>\n\n` +
      `Pastdagi tugmalar orqali xohlagan paytingizda parolingiz yoki loginingizni o'zgartirishingiz mumkin:`;

    await sendMessage(chatId, successMsg, {
      reply_markup: {
        inline_keyboard: [
          [
            { text: "✏️ Parolni o'zgartirish", callback_data: "edit_password" },
            { text: "✏️ Loginni o'zgartirish", callback_data: "edit_username" }
          ],
          [
            { text: "🌐 StudentCompass Saytini Ochish", url: "http://localhost:3000" }
          ]
        ]
      }
    });
  }
}

/**
 * Long Polling loop for receiving Telegram updates
 */
let lastUpdateId = 0;
let isPolling = false;

async function startPolling() {
  if (isPolling) return;
  isPolling = true;
  console.log('🤖 StudentCompass Telegram Bot polling started...');

  while (isPolling) {
    try {
      const res = await fetch(`${TG_API}/getUpdates?offset=${lastUpdateId + 1}&timeout=30`);
      const data = await res.json();

      if (data.ok && Array.isArray(data.result)) {
        for (const update of data.result) {
          lastUpdateId = update.update_id;
          await handleUpdate(update);
        }
      } else {
        await new Promise(r => setTimeout(r, 2000));
      }
    } catch (err) {
      await new Promise(r => setTimeout(r, 3000));
    }
  }
}

function stopPolling() {
  isPolling = false;
}

module.exports = {
  startPolling,
  stopPolling,
  loadUsers,
  saveUsers,
  webAuthSessions
};
