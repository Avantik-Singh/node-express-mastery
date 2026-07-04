const express = require('express');
const booksRouter = require('./routes/books');

function createApp() {
  const app = express();

  app.use(express.json());

  // Mount the books router: all its routes are prefixed with /books
  app.use('/books', booksRouter);

  // 404 for anything unmatched
  app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
  });

  // Error handler — four args, registered LAST.
  app.use((err, req, res, next) => {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Internal server error' });
  });

  return app;
}

module.exports = { createApp };
