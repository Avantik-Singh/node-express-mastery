const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { createServer } = require('./server');

let server;
let baseUrl;

before(async () => {
  server = createServer();
  await new Promise((resolve) => server.listen(0, resolve)); // random free port
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test('GET /ping returns pong', async () => {
  const res = await fetch(`${baseUrl}/ping`);
  assert.strictEqual(res.status, 200);
  assert.match(res.headers.get('content-type'), /application\/json/);
  assert.deepStrictEqual(await res.json(), { message: 'pong' });
});

test('GET /echo returns the text param', async () => {
  const res = await fetch(`${baseUrl}/echo?text=hello`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { echo: 'hello' });
});

test('GET /echo without text returns 400', async () => {
  const res = await fetch(`${baseUrl}/echo`);
  assert.strictEqual(res.status, 400);
  assert.deepStrictEqual(await res.json(), { error: 'text is required' });
});

test('unknown route returns 404', async () => {
  const res = await fetch(`${baseUrl}/nope`);
  assert.strictEqual(res.status, 404);
  assert.deepStrictEqual(await res.json(), { error: 'Not found' });
});
