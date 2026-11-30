'use strict';
const assert = require('node:assert/strict');
const { plants, generate } = require('./plants.js');
assert.ok(plants.length > 1);
for (const plant of plants) {
  for (const field of ['name', 'habitat', 'property']) assert.ok(plant[field].trim());
}
for (let i = 0; i < plants.length; i++) {
  assert.deepEqual(generate(() => (i + 0.5) / plants.length), plants[i]);
}
assert.deepEqual(generate(() => 0), generate(() => 0));
assert.deepEqual(generate(() => 1 - Number.EPSILON), plants[plants.length - 1]);
for (const value of [1, -0.1, NaN, Infinity, '0.5']) {
  assert.throws(() => generate(() => value), RangeError);
}
console.log('Проверки пройдены');
