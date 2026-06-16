const http = require('http');
const config = require('./config/config');
const router = require('./routes');
const logger = require('./utils/logger');

// Create HTTP server and delegate to router
const server = http.createServer((req, res) => {
  // CORS headers for local dev
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  router(req, res);
});

server.listen(config.port, () => {
  logger.log(`Server listening on port ${config.port}`);
});

module.exports = server;
