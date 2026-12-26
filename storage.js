/**
 * StudentCompass — Unified Storage Layer
 * Uses Upstash Redis / Vercel KV REST API when configured (persistent across serverless cold starts),
 * local JSON files when running on a standard writable Node.js server, and in-memory fallback
 * seeded from repo JSON files when running on a read-only filesystem without Redis env vars.
 */

const fs = require('fs');
const path = require('path');

const KEYS = {
  USERS: 'sc:users',
  ORDERS: 'sc:pro_orders',
  SETTINGS: 'sc:pro_settings',
  LEADS: 'sc:leads',
  BOT_STATE_PREFIX: 'sc:bot_state:',
  WEB_AUTH_PREFIX: 'sc:web_auth:'
};

const FILES = {
  USERS: path.join(__dirname, 'users.json'),
  ORDERS: path.join(__dirname, 'pro-orders.json'),
  SETTINGS: path.join(__dirname, 'pro-settings.json'),
  LEADS: path.join(__dirname, 'leads.json'),
  BOT_STATES: path.join(__dirname, 'bot-states.json')
};

const memoryCollections = new Map();
const memoryBotStates = new Map();
const memoryWebAuth = new Map();

function getRedisConfig() {
  const url = (process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '').trim().replace(/\/$/, '');
  const token = (process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '').trim();
  if (url && token) return { url, token };
  return null;
}

function isReadOnlyEnvironment() {
  return Boolean(process.env.VERCEL || process.env.VERCEL_ENV || process.env.AWS_LAMBDA_FUNCTION_NAME);
}

function getStorageMode() {
  if (getRedisConfig()) return 'redis';
  if (isReadOnlyEnvironment()) return 'memory';
  return 'file';
}

function readLocalJsonSeed(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return structuredCloneFallback(fallback);
    const raw = fs.readFileSync(filePath, 'utf-8');
    return raw ? JSON.parse(raw) : structuredCloneFallback(fallback);
  } catch (err) {
    console.error(`Storage seed read error (${path.basename(filePath)}):`, err.message);
    return structuredCloneFallback(fallback);
  }
}

function writeLocalJsonSafe(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error(`Storage write error (${path.basename(filePath)}):`, err.message);
    return false;
  }
}

function structuredCloneFallback(val) {
  return JSON.parse(JSON.stringify(val));
}

async function redisCommand(...args) {
  const cfg = getRedisConfig();
  if (!cfg) throw new Error('Redis is not configured');

  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(args)
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Redis HTTP ${res.status}: ${text.slice(0, 200)}`);
  }

  const data = await res.json();
  if (data && data.error) {
    throw new Error(`Redis error: ${data.error}`);
  }
  return data ? data.result : null;
}

async function getCollection(keyName, filePath, fallback) {
  const mode = getStorageMode();

  if (mode === 'redis') {
    try {
      const raw = await redisCommand('GET', keyName);
      if (raw !== null && raw !== undefined && raw !== '') {
        return typeof raw === 'string' ? JSON.parse(raw) : raw;
      }
      const seeded = readLocalJsonSeed(filePath, fallback);
      await redisCommand('SET', keyName, JSON.stringify(seeded));
      return seeded;
    } catch (err) {
      console.error(`Redis getCollection(${keyName}) fallback:`, err.message);
      if (memoryCollections.has(keyName)) return structuredCloneFallback(memoryCollections.get(keyName));
      return readLocalJsonSeed(filePath, fallback);
    }
  }

  if (mode === 'memory') {
    if (!memoryCollections.has(keyName)) {
      memoryCollections.set(keyName, readLocalJsonSeed(filePath, fallback));
    }
    return structuredCloneFallback(memoryCollections.get(keyName));
  }

  if (!fs.existsSync(filePath)) {
    const init = structuredCloneFallback(fallback);
    writeLocalJsonSafe(filePath, init);
    return init;
  }
  return readLocalJsonSeed(filePath, fallback);
}

async function setCollection(keyName, filePath, data) {
  const mode = getStorageMode();

  if (mode === 'redis') {
    memoryCollections.set(keyName, structuredCloneFallback(data));
    await redisCommand('SET', keyName, JSON.stringify(data));
    return true;
  }

  if (mode === 'memory') {
    memoryCollections.set(keyName, structuredCloneFallback(data));
    return true;
  }

  return writeLocalJsonSafe(filePath, data);
}

async function loadUsers() {
  const data = await getCollection(KEYS.USERS, FILES.USERS, []);
  return Array.isArray(data) ? data : [];
}

async function saveUsers(users) {
  return await setCollection(KEYS.USERS, FILES.USERS, Array.isArray(users) ? users : []);
}

async function loadProOrders() {
  const data = await getCollection(KEYS.ORDERS, FILES.ORDERS, []);
  return Array.isArray(data) ? data : [];
}

async function saveProOrders(orders) {
  return await setCollection(KEYS.ORDERS, FILES.ORDERS, Array.isArray(orders) ? orders : []);
}

async function loadProSettingsRaw() {
  const data = await getCollection(KEYS.SETTINGS, FILES.SETTINGS, {});
  return data && typeof data === 'object' && !Array.isArray(data) ? data : {};
}

async function saveProSettingsRaw(settings) {
  return await setCollection(KEYS.SETTINGS, FILES.SETTINGS, settings || {});
}

async function loadLeads() {
  const data = await getCollection(KEYS.LEADS, FILES.LEADS, []);
  return Array.isArray(data) ? data : [];
}

async function saveLeads(leads) {
  return await setCollection(KEYS.LEADS, FILES.LEADS, Array.isArray(leads) ? leads : []);
}

// Per-user Telegram bot conversation state
async function getUserState(userId) {
  const id = String(userId);
  const mode = getStorageMode();

  if (mode === 'redis') {
    try {
      const raw = await redisCommand('GET', `${KEYS.BOT_STATE_PREFIX}${id}`);
      if (!raw) return null;
      return typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch (err) {
      console.error(`Redis getUserState(${id}) error:`, err.message);
      return memoryBotStates.get(id) || null;
    }
  }

  if (mode === 'memory') {
    return memoryBotStates.get(id) ? structuredCloneFallback(memoryBotStates.get(id)) : null;
  }

  const all = readLocalJsonSeed(FILES.BOT_STATES, {});
  return all[id] || null;
}

async function setUserState(userId, state) {
  const id = String(userId);
  const mode = getStorageMode();

  if (mode === 'redis') {
    memoryBotStates.set(id, structuredCloneFallback(state));
    await redisCommand('SET', `${KEYS.BOT_STATE_PREFIX}${id}`, JSON.stringify(state), 'EX', 86400);
    return true;
  }

  if (mode === 'memory') {
    memoryBotStates.set(id, structuredCloneFallback(state));
    return true;
  }

  const all = readLocalJsonSeed(FILES.BOT_STATES, {});
  all[id] = state;
  return writeLocalJsonSafe(FILES.BOT_STATES, all);
}

async function deleteUserState(userId) {
  const id = String(userId);
  const mode = getStorageMode();

  if (mode === 'redis') {
    memoryBotStates.delete(id);
    await redisCommand('DEL', `${KEYS.BOT_STATE_PREFIX}${id}`);
    return true;
  }

  if (mode === 'memory') {
    memoryBotStates.delete(id);
    return true;
  }

  const all = readLocalJsonSeed(FILES.BOT_STATES, {});
  if (Object.prototype.hasOwnProperty.call(all, id)) {
    delete all[id];
    writeLocalJsonSafe(FILES.BOT_STATES, all);
  }
  return true;
}

// Web-to-Telegram authentication sessions (15 min TTL)
async function getWebAuthSession(token) {
  if (!token) return null;
  const key = String(token);
  const mode = getStorageMode();

  if (mode === 'redis') {
    try {
      const raw = await redisCommand('GET', `${KEYS.WEB_AUTH_PREFIX}${key}`);
      if (!raw) return null;
      return typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch (err) {
      console.error(`Redis getWebAuthSession(${key}) error:`, err.message);
      return memoryWebAuth.get(key) || null;
    }
  }

  const sess = memoryWebAuth.get(key);
  if (!sess) return null;
  if ((sess.createdAt || 0) < Date.now() - 15 * 60 * 1000) {
    memoryWebAuth.delete(key);
    return null;
  }
  return sess;
}

async function setWebAuthSession(token, session) {
  if (!token) return false;
  const key = String(token);
  const mode = getStorageMode();

  if (mode === 'redis') {
    memoryWebAuth.set(key, structuredCloneFallback(session));
    await redisCommand('SET', `${KEYS.WEB_AUTH_PREFIX}${key}`, JSON.stringify(session), 'EX', 900);
    return true;
  }

  memoryWebAuth.set(key, structuredCloneFallback(session));
  return true;
}

function pruneExpiredWebAuthSessions() {
  const cutoff = Date.now() - 15 * 60 * 1000;
  for (const [token, sess] of memoryWebAuth.entries()) {
    if ((sess.createdAt || 0) < cutoff) {
      memoryWebAuth.delete(token);
    }
  }
}

module.exports = {
  FILES,
  KEYS,
  getStorageMode,
  getRedisConfig,
  redisCommand,
  loadUsers,
  saveUsers,
  loadProOrders,
  saveProOrders,
  loadProSettingsRaw,
  saveProSettingsRaw,
  loadLeads,
  saveLeads,
  getUserState,
  setUserState,
  deleteUserState,
  getWebAuthSession,
  setWebAuthSession,
  pruneExpiredWebAuthSessions
};
