import test from 'node:test';
import assert from 'node:assert/strict';
import { clearSavedExam, loadSavedExam, saveExam, SavedExam } from './examSession';
import { QUESTION_BANK } from '../data/questionBank';

const store = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
};

const exam: SavedExam = {
  id: 'exam_1',
  config: { title: 'تجربة', selectedLessonIds: ['u1_l1'], questionCount: 2, mode: 'practice', durationMinutes: 20, randomize: false },
  questions: QUESTION_BANK.slice(0, 2),
  answers: { [QUESTION_BANK[0].id]: { studentAnswer: 'x', isCorrect: false } },
  currentQuestionIndex: 1,
  timeRemainingSeconds: 734,
  savedAt: 1,
};

test('a saved exam comes back with its answers, position and remaining time', () => {
  saveExam(exam);
  assert.deepEqual(loadSavedExam(), JSON.parse(JSON.stringify(exam))); // JSON drops undefined fields
  clearSavedExam();
  assert.equal(loadSavedExam(), null);
});

test('corrupted or empty saved data is ignored instead of crashing', () => {
  store.set('iee_saved_exam_g8', '{not json');
  assert.equal(loadSavedExam(), null);
  store.set('iee_saved_exam_g8', JSON.stringify({ ...exam, questions: [] }));
  assert.equal(loadSavedExam(), null);
});
