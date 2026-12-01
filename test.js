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
async function testCopy() {
  const { readFileSync } = require('node:fs');
  const vm = require('node:vm');
  const elements = Object.fromEntries(['generate', 'copy', 'copy-status', 'placeholder', 'plant', 'name', 'habitat', 'property'].map(id => [id, {
    textContent: '', hidden: false, addEventListener(event, handler) { this[event] = handler; }
  }]));
  elements.copy.hidden = true;
  let written;
  const navigator = { clipboard: { writeText: async text => { written = text; } } };
  vm.runInNewContext(readFileSync('plants.js', 'utf8'), {
    document: { querySelector: id => elements[id.slice(1)], getElementById: id => elements[id] },
    navigator, Math
  });
  elements.generate.click();
  assert.equal(elements.copy.hidden, false);
  await elements.copy.click();
  assert.equal(written, `${elements.name.textContent}\nСреда обитания: ${elements.habitat.textContent}\nНеобычное свойство: ${elements.property.textContent}`);
  assert.equal(elements['copy-status'].textContent, 'Описание скопировано.');
  elements.generate.click();
  assert.equal(elements['copy-status'].textContent, '');
  await elements.copy.click();
  assert.equal(written, `${elements.name.textContent}\nСреда обитания: ${elements.habitat.textContent}\nНеобычное свойство: ${elements.property.textContent}`);
  navigator.clipboard.writeText = async () => { throw new Error('denied'); };
  await elements.copy.click();
  assert.match(elements['copy-status'].textContent, /Не удалось скопировать/);
  delete navigator.clipboard;
  await elements.copy.click();
  assert.match(elements['copy-status'].textContent, /Не удалось скопировать/);
  let resolve;
  navigator.clipboard = { writeText: () => new Promise(done => { resolve = done; }) };
  const pending = elements.copy.click();
  elements.generate.click();
  resolve();
  await pending;
  assert.equal(elements['copy-status'].textContent, '');
}
testCopy().then(() => console.log('Проверки пройдены')).catch(error => { console.error(error); process.exitCode = 1; });
