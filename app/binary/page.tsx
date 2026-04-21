"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

function BinaryConverter() {
  const [decimal, setDecimal] = useState(13);
  const binary = decimal.toString(2).padStart(8, "0");
  const hex = decimal.toString(16).toUpperCase().padStart(2, "0");

  return (
    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-4">
      <div>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Decimal (0-255)</label>
        <input type="number" min="0" max="255" value={decimal} onChange={(e) => setDecimal(Math.max(0, Math.min(255, Number(e.target.value))))} className="w-full mt-1 px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-600 text-sm" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-white dark:bg-slate-700 border dark:border-slate-600">
          <div className="text-xs text-slate-500 dark:text-slate-400">Binary</div>
          <div className="text-lg font-mono font-bold text-indigo-600 dark:text-indigo-400">{binary}</div>
        </div>
        <div className="p-3 rounded-lg bg-white dark:bg-slate-700 border dark:border-slate-600">
          <div className="text-xs text-slate-500 dark:text-slate-400">Hexadecimal</div>
          <div className="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400">0x{hex}</div>
        </div>
      </div>
      <div className="flex gap-1 justify-center">
        {binary.split("").map((b, i) => (
          <div key={i} className={`w-8 h-10 rounded flex items-center justify-center text-sm font-bold ${b === "1" ? "bg-indigo-500 text-white" : "bg-slate-200 dark:bg-slate-600 text-slate-500"}`}>
            {b}
          </div>
        ))}
      </div>
      <div className="text-xs text-center text-slate-500 dark:text-slate-400">
        {binary.split("").map((b, i) => {
          const place = 128 >> i;
          return b === "1" ? `+${place} ` : "";
        }).join("").trim()} = {decimal}
      </div>
    </div>
  );
}

const quizzes = [
  {
    question: "What is the binary value of decimal 5?",
    options: ["101", "110", "100", "111"],
    correct: 0,
    explanation: "4 + 1 = 5, so binary is 101 (4's place on, 2's place off, 1's place on).",
  },
  {
    question: "What is the largest number an 8-bit binary can represent?",
    options: ["128", "255", "256", "512"],
    correct: 1,
    explanation: "8 bits: 11111111 = 128+64+32+16+8+4+2+1 = 255",
  },
  {
    question: "Convert binary 1010 to decimal.",
    options: ["8", "10", "12", "14"],
    correct: 1,
    explanation: "8 + 2 = 10. The 1s are in the 8's place and 2's place.",
  },
];

export default function BinaryPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">0️⃣ Binary & Hexadecimal</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">How computers count using only 0s and 1s.</p>

      <TopicSection title="Why Binary?">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Computers use <strong>binary</strong> because electronic circuits have two states: ON (1) and OFF (0). It's like a light switch — there are only two possibilities.
        </p>
        <InfoBox>
          Everything in a computer — text, images, videos, programs — is stored as a sequence of 0s and 1s.
        </InfoBox>
      </TopicSection>

      <TopicSection title="Binary Place Values">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Just like decimal has units, tens, hundreds... binary has units, twos, fours, eights...
        </p>
        <div className="flex gap-1 justify-center mb-4">
          {[128, 64, 32, 16, 8, 4, 2, 1].map((v) => (
            <div key={v} className="w-10 text-center">
              <div className="text-xs text-slate-500 dark:text-slate-400">{v}</div>
            </div>
          ))}
        </div>
        <CodeBlock title="Example: Convert 13 to binary"
          code={`13 ÷ 2 = 6 remainder 1  ↑
 6 ÷ 2 = 3 remainder 0  |
 3 ÷ 2 = 1 remainder 1  |
 1 ÷ 2 = 0 remainder 1  |

Read remainders from bottom to top: 1101`} />
      </TopicSection>

      <TopicSection title="Interactive Converter">
        <BinaryConverter />
      </TopicSection>

      <TopicSection title="Binary Addition">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Binary addition follows the same rules as decimal, but with only 0 and 1:
        </p>
        <div className="grid grid-cols-2 gap-2 text-sm mb-4">
          <div className="p-2 rounded bg-slate-100 dark:bg-slate-800 text-center">0 + 0 = 0</div>
          <div className="p-2 rounded bg-slate-100 dark:bg-slate-800 text-center">0 + 1 = 1</div>
          <div className="p-2 rounded bg-slate-100 dark:bg-slate-800 text-center">1 + 0 = 1</div>
          <div className="p-2 rounded bg-slate-100 dark:bg-slate-800 text-center">1 + 1 = 10 (0 carry 1)</div>
        </div>
        <CodeBlock title="Example: 5 + 3 = 8"
          code={`  0101   (5)
+ 0011   (3)
--------
  1000   (8)`} />
      </TopicSection>

      <TopicSection title="Hexadecimal (Base 16)">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Hex is a shorthand for binary. One hex digit = 4 binary digits (a nibble).
        </p>
        <div className="grid grid-cols-8 gap-1 text-xs text-center mb-4">
          {["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"].map((h) => (
            <div key={h} className="p-1 rounded bg-slate-100 dark:bg-slate-800 font-mono">{h}</div>
          ))}
        </div>
        <CodeBlock code={`Decimal 255 = Binary 11111111 = Hex FF

# Why hex is useful:
# Memory address: 0x7FFF  (shorter than 0111111111111111)`} />
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Convert decimal 45 to 8-bit binary.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">32 + 8 + 4 + 1 = 45 → <strong>00101101</strong></p>
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Why do computers use binary instead of decimal?</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-300 mt-2">
                <li>Electronic circuits have two states (on/off, high/low voltage)</li>
                <li>Binary is easier to store and process reliably</li>
                <li>Less chance of errors due to voltage fluctuations</li>
              </ul>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
