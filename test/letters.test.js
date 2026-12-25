const test = require('node:test');
const assert = require('node:assert/strict');
const L = require('../letters.js');
test('28 letters with matching example words', () => {
  assert.equal(L.LETTERS.length, 28);
  L.LETTERS.forEach(x => { assert.equal(L.base(x.word), x.ch, x.word); assert.ok(x.name.startsWith(x.ch) || (x.ch === 'ا' && x.name.startsWith('أ')), x.name); assert.ok(x.pic && x.mean && x.sound); });
  assert.equal(L.LETTERS.filter(x => !x.joins).length, 6);
});
test('forms', () => {
  assert.deepEqual(L.forms('ب'), { isolated: 'ب', initial: 'ب\u200D', medial: '\u200Dب\u200D', final: '\u200Dب' });
  assert.deepEqual(L.forms('د'), { isolated: 'د', initial: 'د', medial: '\u200Dد', final: '\u200Dد' });
});
test('rounds', () => {
  const r = L.rng(3);
  for (const k of ['word', 'shape', 'sound']) { const q = L.round(k, r); assert.equal(q.options.length, 4); assert.equal(new Set(q.options).size, 4); assert.ok(q.options.includes(q.answer)); }
  const s = L.round('shape', L.rng(9)); assert.ok(['initial', 'medial', 'final'].includes(s.shape.key));
  const few = L.round('word', L.rng(5), 4); assert.ok('ابتث'.includes(few.answer));
});
