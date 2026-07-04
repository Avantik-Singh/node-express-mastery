const { test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const { createApp } = require('./notes-api');

let server;
let baseUrl;

beforeEach(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.on('listening', resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

afterEach(() => server.close());

const json = (method, path, body) =>
  fetch(`${baseUrl}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

test('GET /notes starts empty', async () => {
  const res = await json('GET', '/notes');
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), []);
});

test('POST /notes creates a note with incrementing ids', async () => {
  const res1 = await json('POST', '/notes', { text: 'buy milk' });
  assert.strictEqual(res1.status, 201);
  assert.deepStrictEqual(await res1.json(), { id: 1, text: 'buy milk' });

  const res2 = await json('POST', '/notes', { text: 'walk dog' });
  assert.deepStrictEqual(await res2.json(), { id: 2, text: 'walk dog' });

  const list = await (await json('GET', '/notes')).json();
  assert.strictEqual(list.length, 2);
});

test('POST /notes without text returns 400', async () => {
  const res = await json('POST', '/notes', {});
  assert.strictEqual(res.status, 400);
  assert.deepStrictEqual(await res.json(), { error: 'text is required' });
});

test('GET /notes/:id returns the note or 404', async () => {
  await json('POST', '/notes', { text: 'hello' });
  const found = await json('GET', '/notes/1');
  assert.strictEqual(found.status, 200);
  assert.deepStrictEqual(await found.json(), { id: 1, text: 'hello' });

  const missing = await json('GET', '/notes/99');
  assert.strictEqual(missing.status, 404);
  assert.deepStrictEqual(await missing.json(), { error: 'Note not found' });
});

test('PUT /notes/:id updates the note', async () => {
  await json('POST', '/notes', { text: 'old' });
  const res = await json('PUT', '/notes/1', { text: 'new' });
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), { id: 1, text: 'new' });

  const badBody = await json('PUT', '/notes/1', {});
  assert.strictEqual(badBody.status, 400);

  const missing = await json('PUT', '/notes/99', { text: 'x' });
  assert.strictEqual(missing.status, 404);
});

test('DELETE /notes/:id removes the note', async () => {
  await json('POST', '/notes', { text: 'temp' });
  const res = await json('DELETE', '/notes/1');
  assert.strictEqual(res.status, 204);

  const list = await (await json('GET', '/notes')).json();
  assert.deepStrictEqual(list, []);

  const missing = await json('DELETE', '/notes/1');
  assert.strictEqual(missing.status, 404);
});
