import React, { useState } from 'react';
import { COMMON_QUESTIONS } from '../data/commonQuestions';

const times = (n: number) => `تكرر ${n} ${n > 10 ? 'مرة' : 'مرات'}`;
const list = (ns: number[]) => [...new Set(ns)].sort((a, b) => a - b).join('، ');

export const CommonQuestionsView: React.FC = () => {
  const [active, setActive] = useState(0);
  const lesson = COMMON_QUESTIONS[active];

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-8">
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">🔥 الأسئلة الشائعة</h1>
      <p className="text-sm sm:text-base text-slate-600 font-medium mb-4">
        أكثر 5 أفكار تكررت في كل درس على مدار كتاب التقييمات كله. الكتاب يعيد الفكرة نفسها بصيغ مختلفة، فالعدد لتكرار الفكرة.
      </p>

      <label htmlFor="common-lesson" className="block text-sm font-black text-slate-800 mb-1">اختر الدرس</label>
      <select
        id="common-lesson"
        value={active}
        onChange={e => setActive(Number(e.target.value))}
        className="w-full rounded-2xl border-2 border-blue-700 !bg-white !text-slate-900 font-bold px-4 py-3 mb-6 cursor-pointer"
      >
        {[...new Set(COMMON_QUESTIONS.map(l => l.unitTitle))].map(unit => (
          <optgroup key={unit} label={unit}>
            {COMMON_QUESTIONS.map((l, i) => l.unitTitle === unit && <option key={l.lessonId} value={i}>{l.lessonTitle}</option>)}
          </optgroup>
        ))}
      </select>

      <ol className="space-y-4">
        {lesson.questions.map((q, i) => (
          <li key={q.title} className="bg-white rounded-2xl border-2 border-slate-200 p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="w-8 h-8 rounded-xl bg-blue-700 text-white font-black flex items-center justify-center">{i + 1}</span>
              <span className="rounded-full bg-rose-100 text-rose-800 text-sm font-black px-3 py-1">{times(q.phrasings.length)}</span>
              <span className="text-xs sm:text-sm text-slate-600 font-bold">
                الأسابيع: {list(q.phrasings.map(p => p.week))} · الصفحات: {list(q.phrasings.map(p => p.page))}
              </span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 leading-relaxed mb-3">{q.title}</h2>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-slate-900 font-semibold leading-relaxed space-y-2">
              <strong className="text-emerald-800">الإجابة النموذجية</strong>
              {q.answers.map(a => <p key={a}>{a}</p>)}
            </div>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-black text-blue-800 py-1">كل صيغ السؤال في الكتاب ({q.phrasings.length})</summary>
              <ul className="mt-2 space-y-3">
                {q.phrasings.map(p => (
                  <li key={p.key} className="border-r-4 border-blue-200 pr-3 text-sm leading-relaxed">
                    <p className="font-bold text-slate-900">{p.prompt}</p>
                    {p.answer && <p className="text-emerald-800 font-semibold">{p.answer}</p>}
                    <p className="text-xs text-slate-500 font-bold">الأسبوع {p.week} · صفحة {p.page}</p>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
};
