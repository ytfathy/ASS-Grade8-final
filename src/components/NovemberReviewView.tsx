import React, { useMemo, useState } from 'react';
import { AnswerEvaluationResult } from '../types/assessment';
import { buildNovemberReview } from '../data/novemberReview';
import { QuestionCard } from './QuestionCard';

interface NovemberReviewViewProps {
  onAnswerSubmit: (
    questionId: string,
    isCorrect: boolean,
    studentAnswer: string,
    evaluation?: AnswerEvaluationResult
  ) => void;
  onOpenInfographic?: (lessonId: string) => void;
}

export const NovemberReviewView: React.FC<NovemberReviewViewProps> = ({ onAnswerSubmit, onOpenInfographic }) => {
  // Shuffled once per visit, so the correct option moves every time the page is opened.
  const sections = useMemo(() => buildNovemberReview(), []);
  const [active, setActive] = useState(0);
  const section = sections[active];

  return (
    <div className="max-w-5xl mx-auto py-6">
      <div className="bg-gradient-to-l from-blue-700 to-indigo-700 text-white rounded-3xl p-5 sm:p-6 mb-6 shadow-md">
        <h2 className="text-xl sm:text-2xl font-black mb-1">📝 مراجعة نوفمبر</h2>
        <p className="text-sm text-blue-100 font-bold">
          {sections.reduce((n, s) => n + s.questions.length, 0)} سؤالاً اختيار من متعدد وصواب وخطأ — ترتيب الاختيارات يتغير في كل مرة تفتح فيها المراجعة.
        </p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-4 scrollbar-none">
        {sections.map((s, i) => (
          <button
            key={s.title}
            onClick={() => setActive(i)}
            className={`flex-shrink-0 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-black border-2 transition-all cursor-pointer ${
              i === active
                ? 'bg-blue-700 text-white border-blue-700 shadow-md shadow-blue-700/20'
                : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {s.title}
            <span className="block text-[11px] font-bold opacity-80">{s.questions.length} سؤالاً</span>
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {section.questions.map((q, idx) => (
          <QuestionCard
            key={q.id}
            question={q}
            questionIndex={idx}
            totalQuestions={section.questions.length}
            mode="practice"
            onAnswerSubmit={onAnswerSubmit}
            onOpenInfographic={onOpenInfographic}
          />
        ))}
      </div>
    </div>
  );
};
