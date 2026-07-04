const http = require('node:http');

function createServer() {
  return http.createServer((req, res) => {
    const sendJson = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(data));
    };

    const url = new URL(req.url, 'http://localhost');

    if (req.method === 'GET' && url.pathname === '/ping') {
      return sendJson(200, { message: 'pong' });
    }

    if (req.method === 'GET' && url.pathname === '/echo') {
      const text = url.searchParams.get('text');
      if (!text) return sendJson(400, { error: 'text is required' });
      return sendJson(200, { echo: text });
    }

    sendJson(404, { error: 'Not found' });
  });
}

module.exports = { createServer };
