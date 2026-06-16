const fs = require('fs');
const config = require('../config/config');

let todos = [];

function load() {
  try {
    const data = fs.readFileSync(config.dataFile, 'utf-8');
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed)) {
      todos = parsed;
    } else {
      todos = [];
    }
  } catch (e) {
    todos = [];
  }
}

function save() {
  try {
    const data = JSON.stringify(todos, null, 2);
    fs.writeFileSync(config.dataFile, data, 'utf-8');
  } catch (e) {
    console.error('Failed to save todos', e);
  }
}

load();

function getTodos() {
  return todos.map((t) => ({ ...t }));
}

function addTodo(todo) {
  const newTodo = {
    id: Date.now().toString(),
    text: todo.text || '',
    completed: !!todo.completed,
    ownerEmail: todo.ownerEmail || ''
  };
  todos.push(newTodo);
  save();
  return newTodo;
}

function updateTodo(id, updates) {
  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  const existing = todos[idx];
  const updated = { ...existing, ...updates };
  todos[idx] = updated;
  save();
  return updated;
}

function removeTodo(id) {
  const before = todos.length;
  todos = todos.filter((t) => t.id !== id);
  if (todos.length < before) {
    save();
    return true;
  }
  return false;
}

module.exports = { getTodos, addTodo, updateTodo, removeTodo };
