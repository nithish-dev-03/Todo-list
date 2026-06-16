const { getTodos, addTodo, updateTodo, removeTodo } = require('../models/todoModel');
const { sendJSON } = require('../utils/responseHelper');
const logger = require('../utils/logger');

// GET /api/todos
function getAll(req, res) {
  const data = getTodos();
  sendJSON(res, 200, data);
}

function getAllByEmail(req, res) {
  const data = getTodos();
  const email = req?.query?.email;
  const filtered = data.filter((todo) => todo.ownerEmail === email);
  sendJSON(res, 200, filtered);
}

// POST /api/todos
function create(req, res) {
  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    try {
      const payload = JSON.parse(body);
      const newTodo = addTodo(payload);
      sendJSON(res, 201, newTodo);
    } catch (e) {
      logger.log('Invalid JSON in POST: ' + e.message);
      sendJSON(res, 400, { error: 'Invalid JSON' });
    }
  });
}

// PUT /api/todos/:id
function update(req, res, id) {
  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    try {
      const payload = JSON.parse(body);
      const updated = updateTodo(id, payload);
      if (!updated) return sendJSON(res, 404, { error: 'Todo not found' });
      sendJSON(res, 200, updated);
    } catch (e) {
      logger.log('Invalid JSON in PUT: ' + e.message);
      sendJSON(res, 400, { error: 'Invalid JSON' });
    }
  });
}

// DELETE /api/todos/:id
function remove(req, res, id) {
  const success = removeTodo(id);
  if (success) {
    res.writeHead(204);
    return res.end();
  }
  sendJSON(res, 404, { error: 'Todo not found' });
}

module.exports = { getAll, create, update, remove,getAllByEmail };
