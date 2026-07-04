const { test } = require('node:test');
const assert = require('node:assert');
const { greet, greetFromArgv } = require('./greet');

test('greet returns a greeting for a name', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
  assert.strictEqual(greet('Linus'), 'Hello, Linus!');
});

test('greetFromArgv skips node binary and script path', () => {
  const argv = ['/usr/bin/node', '/app/script.js', 'Ada', 'Linus'];
  assert.deepStrictEqual(greetFromArgv(argv), ['Hello, Ada!', 'Hello, Linus!']);
});

test('greetFromArgv returns empty array when no args', () => {
  assert.deepStrictEqual(greetFromArgv(['/usr/bin/node', '/app/script.js']), []);
});
