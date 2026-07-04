// Middleware: functions that run before your handlers, in order.
// Run: node examples/03-middleware.js
// Try:
//   curl http://localhost:3000/public
//   curl http://localhost:3000/secret                       (401)
//   curl http://localhost:3000/secret -H 'x-api-key: letmein'
const express = require('express');
const app = express();

// 1. Built-in middleware: parse JSON bodies into req.body
app.use(express.json());

// 2. Custom middleware applied to ALL routes: a request logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next(); // MUST call next() or the request hangs forever
});

// 3. Middleware for specific routes: a tiny auth check
function requireApiKey(req, res, next) {
  if (req.headers['x-api-key'] !== 'letmein') {
    return res.status(401).json({ error: 'Unauthorized' }); // stop the chain
  }
  next();
}

app.get('/public', (req, res) => res.json({ message: 'anyone can see this' }));
app.get('/secret', requireApiKey, (req, res) => res.json({ message: 'top secret!' }));

app.listen(3000, () => console.log('http://localhost:3000'));
