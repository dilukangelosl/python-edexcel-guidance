"use client";

import React, { useState, useEffect } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "How many times does this loop run? for i in range(1, 6):",
    options: ["4", "5", "6", "Infinite"],
    correct: 1,
    explanation: "range(1, 6) gives 1, 2, 3, 4, 5 — that's 5 iterations.",
  },
  {
    question: "Which loop always runs at least once?",
    options: ["FOR loop", "WHILE loop", "REPEAT-UNTIL loop", "None"],
    correct: 2,
    explanation: "REPEAT-UNTIL checks the condition AFTER running, so it always executes at least once.",
  },
];

export default function IterationPage() {
  const [loopType, setLoopType] = useState<"for" | "while" | "repeat">("for");
  const [counter, setCounter] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setCounter((c) => {
        if (loopType === "for" && c >= 5) { setRunning(false); return c; }
        if (loopType === "while" && c >= 5) { setRunning(false); return c; }
        if (loopType === "repeat" && c >= 5) { setRunning(false); return c; }
        return c + 1;
      });
    }, 600);
    return () => clearInterval(interval);
  }, [running, loopType]);

  const startDemo = () => { setCounter(0); setRunning(true); };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">🔄 Iteration (Loops)</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">FOR, WHILE, and REPEAT-UNTIL — repeating code without copy-pasting.</p>

      <TopicSection title="The Assembly Line">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Alex is working at a factory packing 5 boxes. Instead of writing "pack box" 5 times, they use a <strong>loop</strong>:
        </p>
        <CodeBlock title="Without vs With loops"
          code={`# Without a loop (terrible!)
print("Pack box 1")
print("Pack box 2")
print("Pack box 3")
print("Pack box 4")
print("Pack box 5")

# With a loop (much better!)
for i in range(1, 6):
    print(f"Pack box {i}")`}
        />
      </TopicSection>

      <TopicSection title="The Three Types of Loops">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-1">1. FOR Loop — Count-controlled</h4>
            <p className="text-sm text-emerald-700 dark:text-emerald-300 mb-2">Use when you know <strong>exactly how many times</strong> to repeat.</p>
            <CodeBlock code={`for i in range(5):
    print(i)        # Prints 0, 1, 2, 3, 4

for i in range(1, 6):
    print(i)        # Prints 1, 2, 3, 4, 5`} />
          </div>

          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-1">2. WHILE Loop — Pre-condition</h4>
            <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">Check condition <strong>before</strong> each iteration. Might run zero times!</p>
            <CodeBlock code={`password = ""
while password != "secret":
    password = input("Enter password: ")
print("Access granted!")`} />
          </div>

          <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
            <h4 className="font-bold text-purple-800 dark:text-purple-200 mb-1">3. REPEAT-UNTIL — Post-condition</h4>
            <p className="text-sm text-purple-700 dark:text-purple-300 mb-2">Check condition <strong>after</strong> each iteration. Always runs at least once!</p>
            <CodeBlock code={`# Python doesn't have REPEAT-UNTIL, so we simulate it:
while True:
    password = input("Enter password: ")
    if password == "secret":
        break

# Edexcel pseudocode:
# REPEAT
#     INPUT password
# UNTIL password = "secret"`} />
          </div>
        </div>
      </TopicSection>

      <TopicSection title="Interactive Loop Visualiser">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex gap-2 mb-4">
            {(["for", "while", "repeat"] as const).map((t) => (
              <button
                key={t}
                onClick={() => { setLoopType(t); setCounter(0); setRunning(false); }}
                className={`px-3 py-1 rounded-lg text-sm font-medium capitalize ${loopType === t ? "bg-blue-600 text-white" : "bg-white dark:bg-slate-700 border dark:border-slate-600 text-slate-600 dark:text-slate-300"}`}
              >
                {t === "repeat" ? "REPEAT-UNTIL" : `${t.toUpperCase()} Loop`}
              </button>
            ))}
          </div>

          <div className="flex gap-2 mb-4">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm transition-all
                  ${i <= counter && running ? "bg-blue-500 text-white scale-110" : "bg-white dark:bg-slate-700 border dark:border-slate-600 text-slate-400"}
                  ${!running && i < counter ? "bg-emerald-500 text-white" : ""}`}
              >
                {i}
              </div>
            ))}
          </div>

          <div className="text-sm text-slate-600 dark:text-slate-400 mb-3 min-h-[1.5rem]">
            {running && counter < 5 ? `Iteration ${counter + 1}...` : running && counter >= 5 ? "Done!" : counter > 0 ? `Completed ${counter} iterations` : "Press Start to see the loop in action"}
          </div>

          <button onClick={startDemo} disabled={running} className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium">
            {running ? "Running..." : "▶ Start Loop"}
          </button>
        </div>
      </TopicSection>

      <TopicSection title="Nested Loops">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          A loop inside another loop. Common for 2D arrays and tables:
        </p>
        <CodeBlock title="Nested FOR loops"
          code={`# Print a multiplication table
for row in range(1, 4):
    for col in range(1, 4):
        print(row * col, end=" ")
    print()

# Output:
# 1 2 3
# 2 4 6
# 3 6 9`}
        />
        <ExamTip>
          Nested loops appear in trace table questions! If outer runs 3 times and inner runs 4 times, the inner code runs 3 × 4 = 12 times total.
        </ExamTip>
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Trace this code: total = 0, for i = 1 to 4: total = total + i. What is total?</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">0+1+2+3+4 = <strong>10</strong></p>
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Write a WHILE loop that keeps asking for a password until the user enters "1234".</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`password = ""
while password != "1234":
    password = input("Enter password: ")
print("Welcome!")`} />
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
