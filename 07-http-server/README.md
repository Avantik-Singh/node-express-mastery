# 07 — HTTP Server (zero dependencies)

Before Express, understand what it's built on: Node's `http` module. Express is "just" a nicer layer over this.

## The core API

```js
const http = require('node:http');

const server = http.createServer((req, res) => {
  // req: method, url, headers, body (a Readable stream!)
  // res: writeHead(status, headers), end(body)
});

server.listen(3000);
```

What you must do **manually** with raw `http` (and Express does for you):
- Parse the URL and route by method + path
- Read the request body from a stream and JSON-parse it
- Set Content-Type headers
- Handle 404s

## Run the examples

```bash
node examples/01-hello-server.js     # then open http://localhost:3000
node examples/02-routing.js          # try /, /about, /api/time, /nope
node examples/03-json-api.js         # see curl commands inside the file
```

Stop a server with `Ctrl+C`.

## Exercises

Complete `exercises/server.js`, then:

```bash
npm test -- 07-http-server
```
