import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS_DATABASE } from './questionsData';
import { MCQ_REWRITES, QUESTION_BANK } from './questionBank';

test('every weekly question appears in the bank as a 4-option MCQ', () => {
  assert.equal(QUESTION_BANK.length, QUESTIONS_DATABASE.length);
  for (const q of QUESTION_BANK) {
    assert.equal(q.questionType, 'mcq', q.id);
    assert.ok(q.options && q.options.length >= 4, q.id);
    assert.equal(new Set(q.options).size, q.options!.length, `duplicate options in ${q.id}`);
    assert.ok(q.options!.includes(q.correctAnswer), `correct answer missing in ${q.id}`);
  }
});

test('option length does not give the answer away', () => {
  const longest = QUESTION_BANK.filter(q =>
    q.correctAnswer.length > Math.max(...q.options!.filter(o => o !== q.correctAnswer).map(o => o.length))
  ).length;
  // With 4 options, picking the longest should not beat blind guessing (25%).
  assert.ok(longest / QUESTION_BANK.length < 0.25, `correct option is the longest in ${longest} questions`);
});

test('no wrong option is just a copy of another wrong option glued into a longer one', () => {
  for (const q of QUESTION_BANK) {
    const wrong = q.options!.filter(o => o !== q.correctAnswer);
    const long = wrong.reduce((a, b) => (a.length >= b.length ? a : b));
    for (const w of wrong) if (w !== long && w.length > 8) assert.ok(!long.includes(w), `${q.id}: "${w}"`);
  }
});

test('no rewrite points at a question id that does not exist', () => {
  const ids = new Set(QUESTIONS_DATABASE.map(q => q.id));
  for (const [id, r] of Object.entries(MCQ_REWRITES)) {
    assert.ok(ids.has(id), id);
    assert.equal(r.length, 5, `${id} needs [stem, correct, 3 wrong]`);
  }
});
