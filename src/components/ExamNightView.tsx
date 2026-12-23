import React, { useRef, useState } from 'react';
import { EXAM_NIGHT_CHAPTERS, EXAM_NIGHT_POSTER, EXAM_NIGHT_VIDEO } from '../data/examNight';

const UNITS = [...new Set(EXAM_NIGHT_CHAPTERS.map(c => c.unit))];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const ExamNightView: React.FC = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(0);
  const current = EXAM_NIGHT_CHAPTERS.filter(c => time >= c.start).pop();

  const playFrom = (seconds: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = seconds;
    setTime(seconds);
    v.play().catch(() => {}); // the browser may refuse to autoplay; the student can still press play
    v.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="max-w-5xl mx-auto py-4 sm:py-8">
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">🌙 مراجعة ليلة الامتحان</h1>
      <p className="text-sm sm:text-base text-slate-600 font-medium mb-4">
        المنهج كله في فيديو واحد. اختر درسًا لتبدأ منه، أو انتقل إلى أسئلته السريعة.
      </p>

      <video
        ref={video}
        src={EXAM_NIGHT_VIDEO}
        poster={EXAM_NIGHT_POSTER}
        controls
        controlsList="nodownload noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        playsInline
        preload="metadata"
        onTimeUpdate={e => setTime(e.currentTarget.currentTime)}
        aria-label="فيديو مراجعة ليلة الامتحان"
        className="w-full aspect-video rounded-2xl bg-slate-900 shadow-xl mb-6"
      />

      {UNITS.map(unit => (
        <section key={unit} className="mb-6">
          <h2 className="text-sm sm:text-base font-black text-blue-800 mb-2">{unit}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {EXAM_NIGHT_CHAPTERS.filter(c => c.unit === unit).map(c => (
              <div
                key={c.start}
                className={`flex items-stretch rounded-2xl border-2 bg-white overflow-hidden ${c === current ? 'border-indigo-600 shadow-md' : 'border-slate-200'}`}
              >
                <button
                  onClick={() => playFrom(c.start)}
                  aria-current={c === current}
                  className="flex-1 min-w-0 flex items-center gap-3 px-4 py-3 text-right font-bold text-slate-900 hover:bg-indigo-50 cursor-pointer"
                >
                  <span className="shrink-0 text-xs font-black text-indigo-700 bg-indigo-100 rounded-lg px-2 py-1" dir="ltr">{clock(c.start)}</span>
                  <span>{c.title}</span>
                </button>
                <button
                  onClick={() => playFrom(c.quiz)}
                  aria-label={`أسئلة ${c.title}`}
                  className="shrink-0 px-4 py-3 text-sm font-bold text-amber-900 bg-amber-100 hover:bg-amber-200 cursor-pointer"
                >
                  الأسئلة
                </button>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
