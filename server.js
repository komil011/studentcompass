const http = require('http');
const bot = require('./bot.js');
const adminBot = require('./admin-bot.js');
const handleRequest = require('./app.js');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch(err => {
    console.error('Unhandled request error:', err);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ success: false, error: 'Internal Server Error' }));
    }
  });
});

if (require.main === module) {
  process.on('SIGINT', () => {
    bot.stopPolling();
    adminBot.stopAdminPolling();
    server.close(() => process.exit(0));
  });

  process.on('SIGTERM', () => {
    bot.stopPolling();
    adminBot.stopAdminPolling();
    server.close(() => process.exit(0));
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`StudentCompas server is running at http://0.0.0.0:${PORT}`);
    bot.startPolling();
    adminBot.startAdminPolling();
  });
}

module.exports = server;
