// Route params (:id) and query strings (?key=value).
// Run: node examples/02-routes-params.js
// Try:
//   http://localhost:3000/users/42
//   http://localhost:3000/search?q=node&limit=5
const express = require('express');
const app = express();

// :id is a route parameter — available as req.params.id (always a string!)
app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'id must be a number' });
  }
  res.json({ id, name: `User ${id}` });
});

// Query strings live in req.query
app.get('/search', (req, res) => {
  const { q, limit = '10' } = req.query;
  if (!q) return res.status(400).json({ error: 'q is required' });
  res.json({ query: q, limit: Number(limit), results: [] });
});

app.listen(3000, () => console.log('http://localhost:3000'));
