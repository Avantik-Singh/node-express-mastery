const { test } = require('node:test');
const assert = require('node:assert');
const { delay, fetchAll, retry } = require('./async-utils');

test('delay resolves with value after ms', async () => {
  const start = Date.now();
  const result = await delay(50, 'hello');
  assert.strictEqual(result, 'hello');
  assert.ok(Date.now() - start >= 45, 'should wait ~50ms');
});

test('fetchAll fetches in parallel, preserving order', async () => {
  const fetcher = (id) => delay(id === 1 ? 80 : 20, `user-${id}`);
  const start = Date.now();
  const results = await fetchAll([1, 2, 3], fetcher);
  const elapsed = Date.now() - start;
  assert.deepStrictEqual(results, ['user-1', 'user-2', 'user-3']);
  assert.ok(elapsed < 150, `should run in parallel (~80ms), took ${elapsed}ms`);
});

test('retry retries until success', async () => {
  let calls = 0;
  const flaky = async () => {
    calls++;
    if (calls < 3) throw new Error('boom');
    return 'success';
  };
  assert.strictEqual(await retry(flaky, 5), 'success');
  assert.strictEqual(calls, 3);
});

test('retry throws last error after all attempts fail', async () => {
  let calls = 0;
  const alwaysFails = async () => {
    calls++;
    throw new Error(`fail ${calls}`);
  };
  await assert.rejects(() => retry(alwaysFails, 3), { message: 'fail 3' });
  assert.strictEqual(calls, 3);
});
