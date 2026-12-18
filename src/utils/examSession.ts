import { AnswerEvaluationResult, ExamConfig, Question } from '../types/assessment';

/** An unfinished exam kept on the student's device so it can be resumed later. */
export interface SavedExam {
  id: string;
  config: ExamConfig;
  questions: Question[];
  answers: Record<string, { studentAnswer: string; isCorrect: boolean; evaluation?: AnswerEvaluationResult }>;
  currentQuestionIndex: number;
  timeRemainingSeconds: number;
  savedAt: number;
}

const KEY = 'iee_saved_exam_g8';

export function loadSavedExam(): SavedExam | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const exam = JSON.parse(raw) as SavedExam;
    // Ignore anything malformed instead of crashing the app on load.
    return exam && exam.config && Array.isArray(exam.questions) && exam.questions.length > 0 ? exam : null;
  } catch {
    return null;
  }
}

export function saveExam(exam: SavedExam): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(exam));
  } catch {
    // Storage full or blocked (private mode): the exam still runs, it just can't be resumed.
  }
}

export function clearSavedExam(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* storage blocked */
  }
}
