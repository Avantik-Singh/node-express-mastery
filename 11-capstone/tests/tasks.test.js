const { test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const path = require('node:path');

// Test the starter by default; set CAPSTONE_TARGET=solution to test the reference.
const target = process.env.CAPSTONE_TARGET || 'starter';
const { createApp } = require(path.join('..', target, 'app.js'));

let server;
let baseUrl;

beforeEach(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.on('listening', resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

afterEach(() => server.close());

const json = (method, p, body) =>
  fetch(`${baseUrl}${p}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

test('POST /tasks creates with defaults', async () => {
  const res = await json('POST', '/tasks', { title: 'Learn Express' });
  assert.strictEqual(res.status, 201);
  assert.deepStrictEqual(await res.json(), {
    id: 1,
    title: 'Learn Express',
    done: false,
    priority: 'medium',
  });
});

test('POST /tasks validates title and priority', async () => {
  const noTitle = await json('POST', '/tasks', {});
  assert.strictEqual(noTitle.status, 400);
  assert.deepStrictEqual(await noTitle.json(), { error: 'title is required' });

  const badPriority = await json('POST', '/tasks', { title: 'x', priority: 'urgent' });
  assert.strictEqual(badPriority.status, 400);
  assert.deepStrictEqual(await badPriority.json(), {
    error: 'priority must be low, medium, or high',
  });
});

test('GET /tasks lists and filters', async () => {
  await json('POST', '/tasks', { title: 'a', priority: 'high' });
  await json('POST', '/tasks', { title: 'b', priority: 'low' });
  await json('PATCH', '/tasks/1', { done: true });

  const all = await (await json('GET', '/tasks')).json();
  assert.strictEqual(all.length, 2);

  const done = await (await json('GET', '/tasks?done=true')).json();
  assert.strictEqual(done.length, 1);
  assert.strictEqual(done[0].id, 1);

  const high = await (await json('GET', '/tasks?priority=high')).json();
  assert.strictEqual(high.length, 1);

  const combo = await (await json('GET', '/tasks?done=false&priority=low')).json();
  assert.strictEqual(combo.length, 1);
  assert.strictEqual(combo[0].title, 'b');
});

test('GET /tasks/:id returns task or 404', async () => {
  await json('POST', '/tasks', { title: 'find me' });
  const found = await json('GET', '/tasks/1');
  assert.strictEqual(found.status, 200);
  assert.strictEqual((await found.json()).title, 'find me');

  const missing = await json('GET', '/tasks/42');
  assert.strictEqual(missing.status, 404);
  assert.deepStrictEqual(await missing.json(), { error: 'Task not found' });
});

test('PATCH /tasks/:id updates partial fields', async () => {
  await json('POST', '/tasks', { title: 'original' });

  const res = await json('PATCH', '/tasks/1', { done: true, priority: 'high' });
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(await res.json(), {
    id: 1,
    title: 'original',
    done: true,
    priority: 'high',
  });

  const badPriority = await json('PATCH', '/tasks/1', { priority: 'nope' });
  assert.strictEqual(badPriority.status, 400);

  const missing = await json('PATCH', '/tasks/42', { done: true });
  assert.strictEqual(missing.status, 404);
});

test('DELETE /tasks/:id removes or 404s', async () => {
  await json('POST', '/tasks', { title: 'temp' });
  const res = await json('DELETE', '/tasks/1');
  assert.strictEqual(res.status, 204);

  const again = await json('DELETE', '/tasks/1');
  assert.strictEqual(again.status, 404);
});

test('GET /stats reports counts', async () => {
  await json('POST', '/tasks', { title: 'a' });
  await json('POST', '/tasks', { title: 'b' });
  await json('POST', '/tasks', { title: 'c' });
  await json('PATCH', '/tasks/2', { done: true });

  const stats = await (await json('GET', '/stats')).json();
  assert.deepStrictEqual(stats, { total: 3, completed: 1, pending: 2 });
});
