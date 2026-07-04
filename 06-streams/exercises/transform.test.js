const { test } = require('node:test');
const assert = require('node:assert');
const { Readable } = require('node:stream');
const { createUpperCaseStream } = require('./transform');

function collect(stream) {
  return new Promise((resolve, reject) => {
    let data = '';
    stream.on('data', (chunk) => (data += chunk.toString()));
    stream.on('end', () => resolve(data));
    stream.on('error', reject);
  });
}

test('uppercases a single chunk', async () => {
  const source = Readable.from(['hello world']);
  const result = await collect(source.pipe(createUpperCaseStream()));
  assert.strictEqual(result, 'HELLO WORLD');
});

test('uppercases multiple chunks', async () => {
  const source = Readable.from(['node', ' is ', 'fun']);
  const result = await collect(source.pipe(createUpperCaseStream()));
  assert.strictEqual(result, 'NODE IS FUN');
});
