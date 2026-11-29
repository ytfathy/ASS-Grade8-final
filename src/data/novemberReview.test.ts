import test from 'node:test';
import assert from 'node:assert/strict';
import { buildNovemberReview, shuffleOptions } from './novemberReview';

test('November review has the 77 PDF questions plus 20 Yemen questions, each answerable', () => {
  const sections = buildNovemberReview();
  assert.deepEqual(sections.map(s => s.questions.length), [13, 24, 20, 20, 20]);
  const all = sections.flatMap(s => s.questions);
  assert.equal(new Set(all.map(q => q.id)).size, 97);
  for (const q of all) {
    assert.ok(q.options!.includes(q.correctAnswer), q.id);
    assert.equal(new Set(q.options).size, q.options!.length, `duplicate option in ${q.id}`);
  }
});

test('correct option position changes between visits', () => {
  const positions = new Set<number>();
  for (let n = 0; n < 30; n++) {
    const q = buildNovemberReview()[0].questions[0];
    positions.add(q.options!.indexOf(q.correctAnswer));
  }
  assert.ok(positions.size > 1);
});

test('"جميع الإجابات صحيحة" always stays the last option', () => {
  for (let n = 0; n < 20; n++) {
    const o = shuffleOptions(['جميع الإجابات صحيحة', 'أ', 'ب', 'ج']);
    assert.equal(o[o.length - 1], 'جميع الإجابات صحيحة');
  }
});
