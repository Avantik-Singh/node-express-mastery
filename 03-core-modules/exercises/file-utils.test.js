const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { countLines, getExtension, writeLines } = require('./file-utils');

test('countLines counts lines correctly', async () => {
  const file = path.join(os.tmpdir(), `lines-${Date.now()}.txt`);
  await fs.writeFile(file, 'a\nb\nc');
  assert.strictEqual(await countLines(file), 3);
  await fs.writeFile(file, 'a\nb\n');
  assert.strictEqual(await countLines(file), 2);
  await fs.writeFile(file, '');
  assert.strictEqual(await countLines(file), 0);
  await fs.unlink(file);
});

test('getExtension returns lowercase extension without dot', () => {
  assert.strictEqual(getExtension('Photo.PNG'), 'png');
  assert.strictEqual(getExtension('notes.txt'), 'txt');
  assert.strictEqual(getExtension('README'), '');
});

test('writeLines writes newline-joined content with trailing newline', async () => {
  const file = path.join(os.tmpdir(), `write-${Date.now()}.txt`);
  await writeLines(file, ['one', 'two', 'three']);
  const content = await fs.readFile(file, 'utf8');
  assert.strictEqual(content, 'one\ntwo\nthree\n');
  await fs.unlink(file);
});
