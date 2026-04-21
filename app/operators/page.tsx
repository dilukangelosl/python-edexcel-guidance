"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "What is the result of 17 DIV 5?",
    options: ["3.4", "3", "2", "5"],
    correct: 1,
    explanation: "DIV gives the whole number part of division. 17 ÷ 5 = 3 remainder 2, so DIV = 3.",
  },
  {
    question: "What is the result of 17 MOD 5?",
    options: ["3", "2", "5", "0"],
    correct: 1,
    explanation: "MOD gives the remainder. 17 ÷ 5 = 3 remainder 2, so MOD = 2.",
  },
  {
    question: "What is the value of (5 > 3) AND (2 < 1)?",
    options: ["True", "False"],
    correct: 1,
    explanation: "5 > 3 is True, but 2 < 1 is False. True AND False = False.",
  },
];

export default function OperatorsPage() {
  const [a, setA] = useState(17);
  const [b, setB] = useState(5);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">➕ Operators</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Arithmetic, relational, and logical operators — the tools of computation.</p>

      <TopicSection title="Arithmetic Operators">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Alex is running a school shop. They need to calculate prices, discounts, and change. Here are the arithmetic operators every IGCSE student must know:
        </p>

        <div className="overflow-x-auto my-4">
          <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold">
              <tr><th className="px-3 py-2 text-left">Operator</th><th className="px-3 py-2 text-left">Name</th><th className="px-3 py-2 text-left">Example</th><th className="px-3 py-2 text-left">Result</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              <tr><td className="px-3 py-2 font-mono">+</td><td className="px-3 py-2">Add</td><td className="px-3 py-2 font-mono">5 + 3</td><td className="px-3 py-2">8</td></tr>
              <tr><td className="px-3 py-2 font-mono">-</td><td className="px-3 py-2">Subtract</td><td className="px-3 py-2 font-mono">5 - 3</td><td className="px-3 py-2">2</td></tr>
              <tr><td className="px-3 py-2 font-mono">*</td><td className="px-3 py-2">Multiply</td><td className="px-3 py-2 font-mono">5 * 3</td><td className="px-3 py-2">15</td></tr>
              <tr><td className="px-3 py-2 font-mono">/</td><td className="px-3 py-2">Divide</td><td className="px-3 py-2 font-mono">5 / 2</td><td className="px-3 py-2">2.5</td></tr>
              <tr><td className="px-3 py-2 font-mono">DIV</td><td className="px-3 py-2">Integer Division</td><td className="px-3 py-2 font-mono">5 DIV 2</td><td className="px-3 py-2">2</td></tr>
              <tr><td className="px-3 py-2 font-mono">MOD</td><td className="px-3 py-2">Modulo (remainder)</td><td className="px-3 py-2 font-mono">5 MOD 2</td><td className="px-3 py-2">1</td></tr>
              <tr><td className="px-3 py-2 font-mono">^</td><td className="px-3 py-2">Exponent</td><td className="px-3 py-2 font-mono">2 ^ 3</td><td className="px-3 py-2">8</td></tr>
            </tbody>
          </table>
        </div>

        <ExamTip>
          <strong>DIV vs /</strong>: Regular division (/) gives you decimals. DIV chops off the decimal and gives you the whole number. MOD gives you what's left over. These appear in almost every Paper 2 exam!
        </ExamTip>

        <CodeBlock title="DIV and MOD in action"
          code={`# DIV and MOD are exam favourites!

hours = 125
days = hours DIV 24       # 5 (whole days)
remaining = hours MOD 24  # 5 (hours left over)

print(f"{hours} hours = {days} days and {remaining} hours")
# Output: 125 hours = 5 days and 5 hours

# Another common use: checking if a number is even
number = 14
if number MOD 2 == 0:
    print("Even!")
else:
    print("Odd!")`}
        />
      </TopicSection>

      <TopicSection title="Interactive DIV / MOD Calculator">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-20 px-2 py-1 rounded border text-sm dark:bg-slate-900 dark:border-slate-600" />
            <span className="text-slate-500">DIV / MOD</span>
            <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-20 px-2 py-1 rounded border text-sm dark:bg-slate-900 dark:border-slate-600" />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2 rounded bg-white dark:bg-slate-800 border dark:border-slate-700">
              <div className="text-xs text-slate-500">Division (/)</div>
              <div className="font-bold">{b !== 0 ? (a / b).toFixed(2) : "∞"}</div>
            </div>
            <div className="p-2 rounded bg-white dark:bg-slate-800 border dark:border-slate-700">
              <div className="text-xs text-slate-500">DIV</div>
              <div className="font-bold">{b !== 0 ? Math.floor(a / b) : "∞"}</div>
            </div>
            <div className="p-2 rounded bg-white dark:bg-slate-800 border dark:border-slate-700">
              <div className="text-xs text-slate-500">MOD</div>
              <div className="font-bold">{b !== 0 ? a % b : "∞"}</div>
            </div>
          </div>
        </div>
      </TopicSection>

      <TopicSection title="Relational Operators">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          These operators compare two values and return <strong>True</strong> or <strong>False</strong>.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-4">
          {[
            { op: "=", name: "Equal to", ex: "5 = 5 → True" },
            { op: "<>", name: "Not equal to", ex: "5 <> 3 → True" },
            { op: ">", name: "Greater than", ex: "5 > 3 → True" },
            { op: "<", name: "Less than", ex: "5 < 3 → False" },
            { op: ">=", name: "Greater or equal", ex: "5 >= 5 → True" },
            { op: "<=", name: "Less or equal", ex: "5 <= 3 → False" },
          ].map((r) => (
            <div key={r.op} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
              <div className="font-mono font-bold text-blue-600 dark:text-blue-400">{r.op}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400">{r.name}</div>
              <div className="text-xs text-slate-500 mt-1">{r.ex}</div>
            </div>
          ))}
        </div>
      </TopicSection>

      <TopicSection title="Logical Operators (AND, OR, NOT)">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Logical operators combine multiple conditions. Think of them as decision helpers:
        </p>
        <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1 mb-4 text-sm">
          <li><strong>AND</strong> — Both conditions must be true</li>
          <li><strong>OR</strong> — At least one condition must be true</li>
          <li><strong>NOT</strong> — Flips true to false and vice versa</li>
        </ul>

        <CodeBlock title="Logical operators in Python"
          code={`age = 16
has_permit = True

# AND: both must be true
if age >= 17 AND has_permit:
    print("Can drive!")

# OR: at least one must be true
if age < 13 OR age > 19:
    print("Not a teenager")

# NOT: flip the result
is_raining = False
if NOT is_raining:
    print("No umbrella needed")`}
        />
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. A program stores time in minutes (e.g., 145). Write code to convert this to hours and minutes.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`total_minutes = 145
hours = total_minutes DIV 60
minutes = total_minutes MOD 60
print(f"{hours} hours and {minutes} minutes")`} />
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. What is the value of <code>(10 MOD 3 = 1) AND (5 DIV 2 = 2)</code>?</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">
                10 MOD 3 = 1 (True). 5 DIV 2 = 2 (True). True AND True = <strong>True</strong>.
              </p>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
