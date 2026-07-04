const express = require('express');

const PRIORITIES = ['low', 'medium', 'high'];

function createApp() {
  const app = express();
  app.use(express.json());

  let tasks = [];
  let nextId = 1;

  const findTask = (id) => tasks.find((t) => t.id === id);

  app.get('/tasks', (req, res) => {
    let result = tasks;
    if (req.query.done !== undefined) {
      const done = req.query.done === 'true';
      result = result.filter((t) => t.done === done);
    }
    if (req.query.priority) {
      result = result.filter((t) => t.priority === req.query.priority);
    }
    res.json(result);
  });

  app.get('/tasks/:id', (req, res) => {
    const task = findTask(Number(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  });

  app.post('/tasks', (req, res) => {
    const { title, priority = 'medium' } = req.body;
    if (!title) return res.status(400).json({ error: 'title is required' });
    if (!PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: 'priority must be low, medium, or high' });
    }
    const task = { id: nextId++, title, done: false, priority };
    tasks.push(task);
    res.status(201).json(task);
  });

  app.patch('/tasks/:id', (req, res) => {
    const task = findTask(Number(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task not found' });

    const { title, done, priority } = req.body;
    if (priority !== undefined && !PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: 'priority must be low, medium, or high' });
    }
    if (title !== undefined) task.title = title;
    if (done !== undefined) task.done = Boolean(done);
    if (priority !== undefined) task.priority = priority;
    res.json(task);
  });

  app.delete('/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!findTask(id)) return res.status(404).json({ error: 'Task not found' });
    tasks = tasks.filter((t) => t.id !== id);
    res.status(204).end();
  });

  app.get('/stats', (req, res) => {
    const completed = tasks.filter((t) => t.done).length;
    res.json({ total: tasks.length, completed, pending: tasks.length - completed });
  });

  return app;
}

module.exports = { createApp };
