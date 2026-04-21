"use client";

import React, { useState } from "react";

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="my-5 rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-lg">
      {title && (
        <div className="px-4 py-2 bg-slate-800 border-b border-slate-700 text-xs font-semibold text-slate-300 uppercase tracking-wider flex justify-between items-center">
          <span>{title}</span>
          <button onClick={copy} className="text-slate-400 hover:text-white transition-colors text-[11px]">
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      )}
      <pre className="p-4 text-sm text-green-400 font-mono overflow-x-auto leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function QuizCard({ questions }: { questions: { question: string; options: string[]; correct: number; explanation: string }[] }) {
  const [answers, setAnswers] = useState<Record<number, number | null>>({});
  const [showExp, setShowExp] = useState<Record<number, boolean>>({});

  const select = (qIdx: number, optIdx: number) => {
    setAnswers((p) => ({ ...p, [qIdx]: optIdx }));
    setShowExp((p) => ({ ...p, [qIdx]: true }));
  };

  return (
    <div className="space-y-4 mt-4">
      {questions.map((q, qi) => (
        <div key={qi} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 bg-white dark:bg-slate-800/50">
          <p className="font-semibold text-slate-800 dark:text-slate-100 mb-2 text-sm">🎯 {q.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {q.options.map((opt, oi) => {
              const chosen = answers[qi] === oi;
              const correct = q.correct === oi;
              const revealed = showExp[qi];
              return (
                <button
                  key={oi}
                  onClick={() => select(qi, oi)}
                  className={`px-3 py-2 rounded-lg text-left text-sm border transition-all
                    ${revealed && correct ? "bg-emerald-100 border-emerald-500 text-emerald-800 dark:bg-emerald-900/30 dark:border-emerald-400 dark:text-emerald-300" : ""}
                    ${revealed && chosen && !correct ? "bg-rose-100 border-rose-500 text-rose-800 dark:bg-rose-900/30 dark:border-rose-400 dark:text-rose-300" : ""}
                    ${!revealed ? "bg-slate-50 border-slate-200 hover:bg-slate-100 dark:bg-slate-800 dark:border-slate-600 dark:hover:bg-slate-700 dark:text-slate-200" : ""}
                    ${revealed && !chosen && !correct ? "bg-slate-50 border-slate-200 text-slate-400 dark:bg-slate-800 dark:border-slate-700" : ""}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {showExp[qi] && (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg">
              💡 <strong>Explanation:</strong> {q.explanation}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

export function ExamTip({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
      <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-1">📝 Exam Tip</p>
      <div className="text-sm text-amber-700 dark:text-amber-300">{children}</div>
    </div>
  );
}

export function WarningBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 p-4 rounded-xl bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800">
      <p className="text-sm text-rose-800 dark:text-rose-200 font-semibold mb-1">⚠️ Exam Warning</p>
      <div className="text-sm text-rose-700 dark:text-rose-300">{children}</div>
    </div>
  );
}

export function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
      <div className="text-sm text-blue-700 dark:text-blue-300">{children}</div>
    </div>
  );
}

export function TopicSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="scroll-mt-24">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 md:p-8 mb-8">
        <h2 className="text-2xl font-bold mb-4 text-slate-800 dark:text-slate-100">{title}</h2>
        {children}
      </div>
    </section>
  );
}
