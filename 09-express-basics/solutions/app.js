const express = require('express');

function createApp() {
  const app = express();

  app.use(express.json());

  app.use((req, res, next) => {
    res.set('X-Powered-By-Me', 'node-express-mastery');
    next();
  });

  app.get('/hello', (req, res) => {
    res.json({ message: 'Hello, world!' });
  });

  app.get('/hello/:name', (req, res) => {
    res.json({ message: `Hello, ${req.params.name}!` });
  });

  app.post('/sum', (req, res) => {
    const { numbers } = req.body;
    if (!Array.isArray(numbers)) {
      return res.status(400).json({ error: 'numbers must be an array' });
    }
    res.json({ sum: numbers.reduce((a, b) => a + b, 0) });
  });

  return app;
}

module.exports = { createApp };
