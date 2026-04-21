"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "What is the output? x = 10; if x > 5: print('A') else: print('B')",
    options: ["A", "B", "AB", "Error"],
    correct: 0,
    explanation: "10 > 5 is True, so the IF block runs and prints 'A'.",
  },
  {
    question: "How many conditions can you check with IF...ELIF...ELSE?",
    options: ["Only 1", "Only 2", "Any number", "Maximum 3"],
    correct: 2,
    explanation: "You can have any number of ELIF (else if) conditions to check multiple cases.",
  },
];

export default function SelectionPage() {
  const [temperature, setTemperature] = useState(22);

  const getWeather = (temp: number) => {
    if (temp <= 0) return { icon: "❄️", text: "Freezing!", color: "bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200" };
    if (temp <= 15) return { icon: "🧥", text: "Chilly", color: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-200" };
    if (temp <= 25) return { icon: "😊", text: "Pleasant", color: "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-200" };
    if (temp <= 35) return { icon: "☀️", text: "Hot", color: "bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200" };
    return { icon: "🔥", text: "Scorching!", color: "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200" };
  };

  const weather = getWeather(temperature);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">🔀 Selection (If/Else)</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Making decisions in code — choosing what to do based on conditions.</p>

      <TopicSection title="The Traffic Light Analogy">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Alex is walking to school and reaches a traffic light. The decision is simple:
        </p>
        <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1 mb-4 text-sm">
          <li><strong>IF</strong> the light is RED → STOP</li>
          <li><strong>ELSE IF</strong> the light is YELLOW → WAIT</li>
          <li><strong>ELSE</strong> → GO (must be green)</li>
        </ul>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Selection lets programs make decisions based on conditions, just like you do every day.
        </p>
      </TopicSection>

      <TopicSection title="IF, ELIF, ELSE">
        <CodeBlock title="Basic structure"
          code={`score = 75

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Grade: {grade}")   # Grade: C`}
        />
        <InfoBox>
          <strong>Important:</strong> Conditions are checked in order. As soon as one is True, the rest are skipped. So <code>score &gt;= 70</code> must come AFTER <code>score &gt;= 80</code>, or B students would get C!
        </InfoBox>
      </TopicSection>

      <TopicSection title="Comparison Operators">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
          {[
            { op: "==", desc: "Equal to" },
            { op: "!=", desc: "Not equal to" },
            { op: ">", desc: "Greater than" },
            { op: "<", desc: "Less than" },
            { op: ">=", desc: "Greater than or equal" },
            { op: "<=", desc: "Less than or equal" },
          ].map((c) => (
            <div key={c.op} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-center">
              <code className="font-bold text-blue-600 dark:text-blue-400">{c.op}</code>
              <div className="text-xs text-slate-500 dark:text-slate-400">{c.desc}</div>
            </div>
          ))}
        </div>
      </TopicSection>

      <TopicSection title="AND, OR, NOT">
        <CodeBlock title="Logical operators"
          code={`age = 17
has_permit = True

# AND — both must be true
if age >= 16 and has_permit:
    print("Can drive with supervision")

# OR — at least one must be true
day = "Saturday"
if day == "Saturday" or day == "Sunday":
    print("It's the weekend!")

# NOT — reverses the condition
is_raining = False
if not is_raining:
    print("No umbrella needed")`} />
      </TopicSection>

      <TopicSection title="Interactive Weather Decider">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Temperature (°C): {temperature}°C</label>
          <input type="range" min="-10" max="45" value={temperature} onChange={(e) => setTemperature(Number(e.target.value))} className="w-full mt-2" />
          <div className={`mt-4 p-4 rounded-xl text-center ${weather.color}`}>
            <div className="text-3xl mb-1">{weather.icon}</div>
            <div className="text-lg font-bold">{weather.text}</div>
          </div>
          <CodeBlock code={`if temperature <= 0:
    print("❄️ Freezing!")
elif temperature <= 15:
    print("🧥 Chilly")
elif temperature <= 25:
    print("😊 Pleasant")
elif temperature <= 35:
    print("☀️ Hot")
else:
    print("🔥 Scorching!")`} />
        </div>
      </TopicSection>

      <TopicSection title="Nested IF Statements">
        <CodeBlock title="IF inside an IF"
          code={`score = 85
attendance = 90

if score >= 80:
    if attendance >= 85:
        print("Distinction!")
    else:
        print("Merit (attendance too low)")
else:
    print("Pass")`} />
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Write pseudocode to print "Pass" if a score is 50 or above, otherwise print "Fail".</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`if score >= 50:
    print("Pass")
else:
    print("Fail")`} />
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Give one reason why ELIF is better than multiple separate IF statements.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">ELIF is more efficient because once a condition is met, the rest are skipped. With separate IFs, ALL conditions are checked even when one is already true.</p>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
