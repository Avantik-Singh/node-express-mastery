const express = require('express');
const store = require('../store');

const router = express.Router();

// Helper: create an error with an HTTP status attached
function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// GET /books
router.get('/', (req, res) => {
  res.json(store.list());
});

// GET /books/:id
router.get('/:id', (req, res, next) => {
  const book = store.get(Number(req.params.id));
  if (!book) return next(httpError(404, 'Book not found'));
  res.json(book);
});

// POST /books
router.post('/', (req, res, next) => {
  const { title, author } = req.body;
  if (!title || !author) return next(httpError(400, 'title and author are required'));
  const book = store.create({ title, author });
  res.status(201).json(book);
});

// PUT /books/:id
router.put('/:id', (req, res, next) => {
  const { title, author } = req.body;
  if (!title || !author) return next(httpError(400, 'title and author are required'));
  const book = store.update(Number(req.params.id), { title, author });
  if (!book) return next(httpError(404, 'Book not found'));
  res.json(book);
});

// DELETE /books/:id
router.delete('/:id', (req, res, next) => {
  const deleted = store.remove(Number(req.params.id));
  if (!deleted) return next(httpError(404, 'Book not found'));
  res.status(204).end(); // 204 = success, no content
});

module.exports = router;
