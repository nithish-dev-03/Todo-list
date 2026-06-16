const url = require('url');
const logger = require('../utils/logger');
const todoController = require('../controllers/todoController');

function router(req, res) {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname || '';
  const method = req.method.toUpperCase();

  req.query = parsedUrl.query;

  if (!pathname.startsWith('/api/todos')) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'Not found' }));
  }

  const parts = pathname.split('/').filter(Boolean);
  const id = parts[2];

  logger.log(`${method} ${pathname}`);

  if(method === 'GET' && parsedUrl.query.email) return todoController.getAllByEmail(req, res);
  if (method === 'GET' && !id) return todoController.getAll(req, res);
  if (method === 'POST' && !id) return todoController.create(req, res);
  if (method === 'PUT' && id) return todoController.update(req, res, id);
  if (method === 'DELETE' && id) return todoController.remove(req, res, id);

  res.writeHead(405, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Method not allowed' }));
}

module.exports = router;
