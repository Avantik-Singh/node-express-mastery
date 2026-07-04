const { test } = require('node:test');
const assert = require('node:assert');
const { Logger } = require('./logger');

test('log stores entry and emits "log"', () => {
  const logger = new Logger();
  const seen = [];
  logger.on('log', (entry) => seen.push(entry));

  logger.log('server started');

  assert.deepStrictEqual(logger.entries, [{ level: 'info', message: 'server started' }]);
  assert.deepStrictEqual(seen, [{ level: 'info', message: 'server started' }]);
});

test('error stores entry and emits both events', () => {
  const logger = new Logger();
  const logs = [];
  const errors = [];
  logger.on('log', (entry) => logs.push(entry));
  logger.on('error-logged', (msg) => errors.push(msg));

  logger.error('disk full');

  assert.deepStrictEqual(logger.entries, [{ level: 'error', message: 'disk full' }]);
  assert.deepStrictEqual(logs, [{ level: 'error', message: 'disk full' }]);
  assert.deepStrictEqual(errors, ['disk full']);
});

test('entries accumulate in order', () => {
  const logger = new Logger();
  logger.log('one');
  logger.error('two');
  logger.log('three');
  assert.deepStrictEqual(
    logger.entries.map((e) => e.message),
    ['one', 'two', 'three']
  );
});
