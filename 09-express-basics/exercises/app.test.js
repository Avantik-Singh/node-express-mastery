const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { createApp } = require('./app');

let server;
let baseUrl;

before(async () => {
  const app = createApp();
  server = app.listen(0);
  await new Promise((resolve) => server.on('listening', resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test('GET /hello returns greeting', async () => {
  const res = await fetch(`${baseUrl}/hello`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { message: 'Hello, world!' });
});

test('GET /hello/:name greets by name', async () => {
  const res = await fetch(`${baseUrl}/hello/Ada`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { message: 'Hello, Ada!' });
});

test('POST /sum adds numbers', async () => {
  const res = await fetch(`${baseUrl}/sum`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ numbers: [1, 2, 3] }),
  });
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { sum: 6 });
});

test('POST /sum rejects non-array', async () => {
  const res = await fetch(`${baseUrl}/sum`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ numbers: 'nope' }),
  });
  assert.strictEqual(res.status, 400);
  assert.deepStrictEqual(await res.json(), { error: 'numbers must be an array' });
});

test('custom header middleware applies to all routes', async () => {
  const res = await fetch(`${baseUrl}/hello`);
  assert.strictEqual(res.headers.get('x-powered-by-me'), 'node-express-mastery');
});
