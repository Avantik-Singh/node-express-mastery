// The simplest possible web server.
// Run: node examples/01-hello-server.js  then open http://localhost:3000
const http = require('node:http');

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`); // every request hits this function
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello from a raw Node server!\n');
});

server.listen(3000, () => {
  console.log('Listening on http://localhost:3000 (Ctrl+C to stop)');
});
