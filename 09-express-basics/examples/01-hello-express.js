// Compare this to 07-http-server/examples/02-routing.js — same result, way less code.
// Run: node examples/01-hello-express.js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('<h1>Hello Express!</h1><a href="/api/time">JSON endpoint</a>');
});

app.get('/api/time', (req, res) => {
  res.json({ now: new Date().toISOString() }); // sets Content-Type for you
});

// Unmatched routes get a 404 automatically — no manual handling needed.

app.listen(3000, () => console.log('http://localhost:3000'));
