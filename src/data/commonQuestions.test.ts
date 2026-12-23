import test from 'node:test';
import assert from 'node:assert/strict';
import { COMMON_IDEAS, COMMON_QUESTIONS, partOf } from './commonQuestions';
import { QUESTIONS_DATABASE } from './questionsData';

test('every lesson has its 5 most repeated ideas, most repeated first', () => {
  const lessons = new Set(QUESTIONS_DATABASE.map(q => q.lessonId).filter(id => !id.endsWith('_monthly')));
  assert.deepEqual(COMMON_QUESTIONS.map(l => l.lessonId), [...lessons]);
  for (const l of COMMON_QUESTIONS) {
    assert.equal(l.questions.length, 5, l.lessonId);
    const counts = l.questions.map(q => q.phrasings.length);
    assert.deepEqual(counts, [...counts].sort((a, b) => b - a), l.lessonId);
    assert.ok(counts[4] >= 3, `${l.lessonId}: an idea asked fewer than 3 times`);
  }
});

test('repeat counts are real: no question counted twice, and each belongs to the lesson or its monthly test', () => {
  const lessonOf = new Map(QUESTIONS_DATABASE.map(q => [q.id, q.lessonId]));
  for (const [lessonId, ideas] of Object.entries(COMMON_IDEAS)) {
    for (const idea of ideas) {
      const ids = idea.asked.map(k => k.split('#')[0]);
      assert.equal(new Set(idea.asked).size, idea.asked.length, idea.title);
      for (const id of ids) assert.ok([lessonId, `${lessonId.slice(0, 2)}_monthly`].includes(lessonOf.get(id)!), `${id} in ${lessonId}`);
    }
  }
});

test('every phrasing has text and every idea has a model answer', () => {
  for (const l of COMMON_QUESTIONS) for (const q of l.questions) {
    for (const a of q.answers) assert.ok(a.length > 3, q.title);
    for (const p of q.phrasings) assert.ok(p.prompt.length > 3, p.key);
  }
});

test('partOf picks one part of a packed question', () => {
  assert.equal(partOf('بم تفسر: 9- قيام الحضارة. 10- سقوط بغداد 656 هـ. 11- المرأة.', '10'), 'سقوط بغداد 656 هـ.');
  assert.equal(partOf('1: الصين. 2: الهند.', '2'), 'الهند.');
  assert.equal(partOf('نص بلا أرقام', '1'), '');
});
