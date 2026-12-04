const test = require('node:test');
const assert = require('node:assert');
const { generateRandomString } = require('./utils');

test('should return a random string with the specified length', (t, done) => {
  generateRandomString(10, (error, result) => {
    assert.strictEqual(error, null);
    assert.strictEqual(typeof result, 'string');
    assert.strictEqual(result.length, 10);
    done();
  });
});

test('should return an error when length is not a number', (t, done) => {
  generateRandomString('10', (error, result) => {
    assert.ok(error instanceof Error);
    assert.strictEqual(error.message, 'Length must be a number');
    assert.strictEqual(result, undefined);
    done();
  });
});

test('should return an error when length is less than 1', (t, done) => {
  generateRandomString(0, (error, result) => {
    assert.ok(error instanceof Error);
    assert.strictEqual(error.message, 'Length must be greater than 0');
    assert.strictEqual(result, undefined);
    done();
  });
});