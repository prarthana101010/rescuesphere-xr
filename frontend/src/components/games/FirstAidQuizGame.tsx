import React, { useState } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';

interface QItem {
  q: string;
  options: string[];
  ans: number;
  why: string;
}

const QUESTIONS: QItem[] = [
  { q: 'During a thunderstorm outdoors, what is the SAFEST immediate action?', options: ['Stand under a tall tree', 'Shelter inside an enclosed building or metal-roof vehicle', 'Lie flat in an open pond', 'Hold up a metal umbrella'], ans: 1, why: 'Trees attract lightning. Enclosed buildings or hard-top vehicles offer Faraday protection.' },
  { q: 'What is the first step for a minor/moderate thermal skin burn?', options: ['Apply ice directly', 'Apply butter or toothpaste', 'Cool with clean running water for 10–20 min', 'Pop any blisters'], ans: 2, why: 'Cool running water stops tissue heat damage safely. Avoid ice, oils, or breaking blisters.' },
  { q: 'In a building during an earthquake, what should you do?', options: ['Run to the elevator', 'Drop, Cover, and Hold On under sturdy furniture', 'Stand on a balcony', 'Jump down stairs immediately'], ans: 1, why: 'Most injuries come from falling debris. Never use elevators during shaking.' },
  { q: 'How should you treat severe external bleeding on an arm?', options: ['Apply firm direct pressure with clean dressing', 'Wash with hot water only', 'Remove deeply embedded objects immediately', 'Wait until dizzy'], ans: 0, why: 'Direct firm pressure controls hemorrhage first; keep embedded objects stabilized.' },
  { q: 'During a flash flood, why must you never drive through moving water?', options: ['It cleans tires', 'Just 30–45 cm of rushing water can sweep away vehicles', 'Engine gets cold', 'GPS stops working'], ans: 1, why: 'Turn Around, Don’t Drown — water depth and road washouts are hidden.' },
  { q: 'During a severe heatwave, what are early warning signs of heatstroke?', options: ['Shivering & blue lips', 'Confusion, hot skin, rapid pulse, fainting', 'Mild thirst only', 'Sneezing'], ans: 1, why: 'Heatstroke is a medical emergency — move to shade, cool rapidly, and call emergency services.' },
  { q: 'If thick smoke fills a corridor during a fire, how should you evacuate?', options: ['Run standing tall', 'Stay low near the floor & use marked stairs/EXIT', 'Take the elevator', 'Open all windows wide'], ans: 1, why: 'Cleaner, cooler air stays lower near the floor. Elevators can trap passengers.' },
  { q: 'What helps someone showing mild hypothermia in freezing winter weather?', options: ['Rub limbs vigorously with snow', 'Give alcohol to warm up', 'Move to shelter, remove wet clothes, add dry thermal layers', 'Leave them outside sitting'], ans: 2, why: 'Dry insulation and gradual core rewarming prevent cardiac shock.' },
];

export const FirstAidQuizGame: React.FC<{ onHighScore: (score: number) => void }> = ({ onHighScore }) => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const cur = QUESTIONS[idx];

  const select = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === cur.ans) setScore((s) => s + 15);
  };

  const next = () => {
    if (idx + 1 >= QUESTIONS.length) {
      setDone(true);
      onHighScore(score);
    } else {
      setIdx((x) => x + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    return (
      <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center">
        <Trophy className="mx-auto h-10 w-10 text-amber-300" />
        <h3 className="mt-2 font-display text-2xl font-bold text-white">Quiz Complete! {score}/{QUESTIONS.length * 15}</h3>
        <button onClick={restart} className="btn-primary mt-4 text-xs"><RotateCcw className="h-4 w-4" /> Retry Quiz</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="rounded border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 text-sky-200">Q {idx + 1}/{QUESTIONS.length}</span>
        <span className="rounded border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-amber-200">SCORE {score}</span>
      </div>
      <div className="rounded-xl border border-slate-400/20 bg-[#070f1d] p-5">
        <p className="text-base font-bold text-white">{cur.q}</p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {cur.options.map((opt, i) => {
            let cls = 'border-slate-400/25 bg-[#0c1628] text-slate-200 hover:border-sky-400/50';
            if (picked !== null) {
              if (i === cur.ans) cls = 'border-emerald-400 bg-emerald-500/20 text-emerald-100';
              else if (i === picked) cls = 'border-red-400 bg-red-500/20 text-red-100';
            }
            return (
              <button key={i} onClick={() => select(i)} className={`rounded-lg border px-4 py-3 text-left text-xs font-medium transition ${cls}`}>
                {opt}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-sky-400/30 bg-sky-500/10 p-3 text-xs text-sky-100">
            <span>{picked === cur.ans ? '✅ Correct! ' : '💡 Note: '}{cur.why}</span>
            <button onClick={next} className="btn-primary py-1.5 px-3 text-xs">Next →</button>
          </div>
        )}
      </div>
    </div>
  );
};
