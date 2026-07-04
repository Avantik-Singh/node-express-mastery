const { test } = require('node:test');
const assert = require('node:assert');
const calculator = require('./calculator');

test('exports add, subtract, divide', () => {
  assert.strictEqual(typeof calculator.add, 'function');
  assert.strictEqual(typeof calculator.subtract, 'function');
  assert.strictEqual(typeof calculator.divide, 'function');
});

test('add and subtract work', () => {
  assert.strictEqual(calculator.add(2, 3), 5);
  assert.strictEqual(calculator.subtract(10, 4), 6);
});

test('divide works and rejects zero', () => {
  assert.strictEqual(calculator.divide(10, 2), 5);
  assert.throws(() => calculator.divide(1, 0), { message: 'Cannot divide by zero' });
});
