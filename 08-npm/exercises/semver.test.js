const { test } = require('node:test');
const assert = require('node:assert');
const { parseVersion, satisfiesCaret } = require('./semver');

test('parseVersion splits into numeric parts', () => {
  assert.deepStrictEqual(parseVersion('4.21.3'), { major: 4, minor: 21, patch: 3 });
  assert.deepStrictEqual(parseVersion('1.0.0'), { major: 1, minor: 0, patch: 0 });
});

test('satisfiesCaret accepts same-major, newer-or-equal versions', () => {
  assert.strictEqual(satisfiesCaret('4.21.0', '4.21.0'), true);
  assert.strictEqual(satisfiesCaret('4.22.0', '4.21.0'), true);
  assert.strictEqual(satisfiesCaret('4.21.5', '4.21.0'), true);
});

test('satisfiesCaret rejects different major or older versions', () => {
  assert.strictEqual(satisfiesCaret('5.0.0', '4.21.0'), false);
  assert.strictEqual(satisfiesCaret('4.20.9', '4.21.0'), false);
  assert.strictEqual(satisfiesCaret('3.99.99', '4.21.0'), false);
});
