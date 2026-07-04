const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { createApp } = require('../src/app');
const Task = require('../src/models/Task');

let mongod;
let server;
let baseUrl;

before(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
  server = createApp().listen(0);
  await new Promise((resolve) => server.on('listening', resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

after(async () => {
  server.close();
  await mongoose.disconnect();
  await mongod.stop();
});

beforeEach(async () => {
  await Task.deleteMany({});
});

const json = (method, p, body) =>
  fetch(`${baseUrl}${p}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

test('full CRUD lifecycle', async () => {
  // create
  const created = await json('POST', '/api/tasks', { title: 'Ship MERN app' });
  assert.strictEqual(created.status, 201);
  const task = await created.json();
  assert.strictEqual(task.title, 'Ship MERN app');
  assert.strictEqual(task.done, false);
  assert.ok(task._id);

  // list
  const list = await (await json('GET', '/api/tasks')).json();
  assert.strictEqual(list.length, 1);

  // update
  const patched = await json('PATCH', `/api/tasks/${task._id}`, { done: true });
  assert.strictEqual(patched.status, 200);
  assert.strictEqual((await patched.json()).done, true);

  // delete
  const deleted = await json('DELETE', `/api/tasks/${task._id}`);
  assert.strictEqual(deleted.status, 204);
  assert.deepStrictEqual(await (await json('GET', '/api/tasks')).json(), []);
});

test('validation and 404s', async () => {
  const noTitle = await json('POST', '/api/tasks', {});
  assert.strictEqual(noTitle.status, 400);

  const badId = await json('PATCH', '/api/tasks/not-a-real-id', { done: true });
  assert.strictEqual(badId.status, 404);

  const missing = await json('DELETE', `/api/tasks/${new mongoose.Types.ObjectId()}`);
  assert.strictEqual(missing.status, 404);
});
