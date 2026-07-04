# 09 — Express Basics

Express is the most popular Node web framework. Compare with module 07 — everything you did manually, Express does in one line.

## Hello Express

```js
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Hello!'));

app.listen(3000);
```

## Core concepts

### Routing
```js
app.get('/users', handler);          // method + path
app.get('/users/:id', (req, res) => {
  req.params.id;                     // route parameters
  req.query.sort;                    // ?sort=asc query string
});
```

### Responses
```js
res.send('text or html');   // auto-detects content type
res.json({ ok: true });     // JSON + correct header
res.status(404).json(...);  // set status code
```

### Middleware — the heart of Express

A middleware is a function `(req, res, next)` that runs **before** your route handler. Call `next()` to pass control on, or send a response to stop the chain.

```js
app.use(express.json());            // built-in: parse JSON bodies -> req.body
app.use((req, res, next) => {       // custom: logger
  console.log(req.method, req.url);
  next();
});
```

Request flow: `request → middleware 1 → middleware 2 → route handler → response`

## Run the examples

```bash
node examples/01-hello-express.js    # http://localhost:3000
node examples/02-routes-params.js
node examples/03-middleware.js
```

## Exercises

Complete `exercises/app.js`, then:

```bash
npm test -- 09-express-basics
```
