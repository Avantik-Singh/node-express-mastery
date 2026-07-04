const express = require('express');
const tasksRouter = require('./routes/tasks');

function createApp() {
  const app = express();

  app.use(express.json());
  app.use('/api/tasks', tasksRouter);

  app.use((req, res) => res.status(404).json({ error: 'Not found' }));

  app.use((err, req, res, next) => {
    // Invalid MongoDB ObjectIds throw a CastError -> treat as 404
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Task not found' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

module.exports = { createApp };
