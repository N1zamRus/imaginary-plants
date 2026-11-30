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
console.log('Проверки пройдены');
