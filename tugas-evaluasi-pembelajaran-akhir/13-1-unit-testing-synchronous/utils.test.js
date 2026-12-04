const test = require('node:test');
const assert = require('node:assert');
const { generateRandomStringSync } = require('./utils');

test('should return a random string with the specified length', () => {
  const result = generateRandomStringSync(10);

  assert.strictEqual(typeof result, 'string');
  assert.strictEqual(result.length, 10);
});

test('should throw an error when length is not a number', () => {
  assert.throws(
    () => generateRandomStringSync('10'),
    {
      message: 'Length must be a number',
    },
  );
});

test('should throw an error when length is less than 1', () => {
  assert.throws(
    () => generateRandomStringSync(0),
    {
      message: 'Length must be at least 1',
    },
  );
});