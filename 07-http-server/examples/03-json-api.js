// Reading a JSON request body — the request is a stream, so you must
// collect chunks yourself. (Express does this for you with express.json()!)
//
// Run: node examples/03-json-api.js
// Then in another terminal:
//   curl http://localhost:3000/messages
//   curl -X POST http://localhost:3000/messages -H 'Content-Type: application/json' -d '{"text":"hi"}'
const http = require('node:http');

const messages = [];

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const sendJson = (status, data) => {
    res.writeHead(status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
  };

  if (req.method === 'GET' && req.url === '/messages') {
    return sendJson(200, messages);
  }

  if (req.method === 'POST' && req.url === '/messages') {
    try {
      const body = await readBody(req);
      if (!body.text) return sendJson(400, { error: 'text is required' });
      const message = { id: messages.length + 1, text: body.text };
      messages.push(message);
      return sendJson(201, message);
    } catch {
      return sendJson(400, { error: 'Invalid JSON' });
    }
  }

  sendJson(404, { error: 'Not found' });
});

server.listen(3000, () => console.log('http://localhost:3000'));
