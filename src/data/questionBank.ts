import { Question } from '../types/assessment';
import { QUESTIONS_DATABASE } from './questionsData';
import u1_l1 from './mcqBank/u1_l1.json';
import u1_l2 from './mcqBank/u1_l2.json';
import u1_monthly from './mcqBank/u1_monthly.json';
import u2_l1 from './mcqBank/u2_l1.json';
import u2_l2 from './mcqBank/u2_l2.json';
import u2_l3 from './mcqBank/u2_l3.json';
import u2_l4 from './mcqBank/u2_l4.json';
import u2_monthly from './mcqBank/u2_monthly.json';
import u3_l1 from './mcqBank/u3_l1.json';
import u3_l2 from './mcqBank/u3_l2.json';
import u3_l3 from './mcqBank/u3_l3.json';
import u3_monthly from './mcqBank/u3_monthly.json';
import u4_l1 from './mcqBank/u4_l1.json';
import u4_l2 from './mcqBank/u4_l2.json';
import u4_monthly from './mcqBank/u4_monthly.json';

/** Per question id: [MCQ stem, correct option, wrong option, wrong option, wrong option]. */
export const MCQ_REWRITES: Record<string, string[]> = {
  ...u1_l1, ...u1_l2, ...u1_monthly,
  ...u2_l1, ...u2_l2, ...u2_l3, ...u2_l4, ...u2_monthly,
  ...u3_l1, ...u3_l2, ...u3_l3, ...u3_monthly,
  ...u4_l1, ...u4_l2, ...u4_monthly,
};

// Stable per-question position for the correct option, so answers aren't always "A".
const slot = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 4;

/** Every weekly-assessment question as multiple choice. Same ids, so answers count toward the same progress. */
export const QUESTION_BANK: Question[] = QUESTIONS_DATABASE.flatMap((q): Question[] => {
  if (q.questionType === 'mcq') return [q];
  const r = MCQ_REWRITES[q.id];
  if (!r) return [];
  const [prompt, correct, ...wrong] = r;
  const options = [...wrong];
  options.splice(slot(q.id), 0, correct);
  return [{
    ...q,
    questionType: 'mcq',
    prompt,
    subPrompt: undefined,
    options,
    correctAnswer: correct,
    acceptableAnswers: undefined,
    explanation: `الإجابة النموذجية من الكتاب: ${q.correctAnswer}${q.explanation ? `\n${q.explanation}` : ''}`,
  }];
});
