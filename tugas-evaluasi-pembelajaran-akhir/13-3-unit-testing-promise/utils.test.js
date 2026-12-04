const test = require('node:test');
const assert = require('node:assert');
const { generateRandomStringProm } = require('./utils');

test('should return a random string with the specified length', async () => {
  const result = await generateRandomStringProm(10);

  assert.strictEqual(typeof result, 'string');
  assert.strictEqual(result.length, 10);
});

test('should reject when length is not a number', async () => {
  await assert.rejects(
    generateRandomStringProm('10'),
    {
      message: 'Length must be a number',
    },
  );
});

test('should reject when length is less than 1', async () => {
  await assert.rejects(
    generateRandomStringProm(0),
    {
      message: 'Length must be greater than 0',
    },
  );
});