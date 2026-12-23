const { handleRequest } = require('../app.js');

module.exports = async function handler(req, res) {
  try {
    await handleRequest(req, res);
  } catch (err) {
    console.error('Vercel handler error:', err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ success: false, error: 'Internal Server Error' }));
    }
  }
};
