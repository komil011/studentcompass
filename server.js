const http = require('http');
const fs = require('fs');
const path = require('path');
const { startPolling, loadUsers, saveUsers, webAuthSessions } = require('./bot.js');

const PORT = process.env.PORT || 3000;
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
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf'
};

function parseJsonBody(req) {
  return new Promise((resolve) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        resolve(JSON.parse(body || '{}'));
      } catch {
        resolve({});
      }
    });
  });
}

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host}`);
  const pathname = urlObj.pathname;

  // Handle CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end();
    return;
  }

  // ==================== HEALTH CHECK ====================
  if (pathname === '/health' && req.method === 'GET') {
    sendJson(res, 200, { status: 'ok', service: 'studentcompass', uptime: process.uptime() });
    return;
  }

  // ==================== REST API ENDPOINTS ====================

  // 1. Check or Create Telegram Session
  if (pathname === '/api/create-telegram-session' && req.method === 'GET') {
    const token = 'auth_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
    webAuthSessions.set(token, { status: 'pending', createdAt: Date.now() });
    sendJson(res, 200, {
      success: true,
      token: token,
      botUrl: `https://t.me/studentcompass_bot?start=${token}`
    });
    return;
  }

  // 2. Poll for Telegram Session Status
  if (pathname === '/api/check-telegram-session' && req.method === 'GET') {
    const token = urlObj.searchParams.get('token');
    const session = webAuthSessions.get(token);
    if (!session) {
      sendJson(res, 200, { authenticated: false, message: 'Session expired or not found' });
      return;
    }
    if (session.status === 'approved') {
      sendJson(res, 200, { authenticated: true, user: session.user });
      return;
    }
    sendJson(res, 200, { authenticated: false, status: 'pending' });
    return;
  }

  // 3. User Login (Supports Username, @Username, or Phone Number)
  if (pathname === '/api/login' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const inputLogin = (body.username || '').trim().toLowerCase();
    const inputPass = body.password || '';

    if (!inputLogin || !inputPass) {
      sendJson(res, 400, { success: false, error: 'Login va parol kiritilishi shart' });
      return;
    }

    const cleanInput = inputLogin.replace(/^@/, '');
    const cleanPhone = inputLogin.replace(/[\s\-()]/g, '');

    const users = loadUsers();
    const user = users.find(u => {
      const uUsername = (u.username || '').toLowerCase();
      const uPhone = (u.phone || '').replace(/[\s\-()]/g, '');
      return uUsername === cleanInput || uPhone === cleanPhone || (uPhone && cleanPhone && uPhone.endsWith(cleanPhone));
    });

    if (!user) {
      sendJson(res, 404, { success: false, error: `"${inputLogin}" topilmadi! Iltimos, Telegram orqali yoki saytda ro'yxatdan o'ting.` });
      return;
    }

    if (user.password !== inputPass) {
      sendJson(res, 401, { success: false, error: "Kiritilgan parol noto'g'ri!" });
      return;
    }

    sendJson(res, 200, {
      success: true,
      user: {
        id: user.id,
        name: user.name,
        username: user.username,
        phone: user.phone,
        region: user.region || '',
        targetDirection: user.targetDirection || '',
        registeredAt: user.registeredAt
      }
    });
    return;
  }

  // 4. Web Registration API
  if (pathname === '/api/register' && req.method === 'POST') {
    const body = await parseJsonBody(req);
    const { name, username, password, phone, region, targetDirection } = body;

    if (!name || !username || !password) {
      sendJson(res, 400, { success: false, error: "Barcha maydonlarni to'ldiring" });
      return;
    }

    const cleanUser = username.trim().toLowerCase().replace(/^@/, '');
    const users = loadUsers();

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

    users.push(newUser);
    saveUsers(users);

    sendJson(res, 201, {
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        username: newUser.username,
        phone: newUser.phone,
        region: newUser.region,
        targetDirection: newUser.targetDirection,
        registeredAt: newUser.registeredAt
      }
    });
    return;
  }

    // 5. AI Chat Assistant API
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

  // Security check to prevent directory traversal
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
});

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

// Start Server and Telegram Bot Polling
server.listen(PORT, '0.0.0.0', () => {
  console.log(`StudentCompas server is running at http://0.0.0.0:${PORT}`);
  startPolling();
});
