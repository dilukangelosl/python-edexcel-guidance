"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "What is the main difference between a FUNCTION and a PROCEDURE?",
    options: ["A function has parameters, a procedure doesn't", "A function returns a value, a procedure doesn't", "A procedure is faster", "There is no difference"],
    correct: 1,
    explanation: "Functions RETURN a value. Procedures perform an action but don't return anything.",
  },
  {
    question: "What are 'length' and 'width' in this code? def area(length, width): return length * width",
    options: ["Arguments", "Parameters", "Variables", "Constants"],
    correct: 1,
    explanation: "length and width are PARAMETERS (the placeholders in the definition). The actual values passed when calling are ARGUMENTS.",
  },
];

export default function FunctionsPage() {
  const [length, setLength] = useState(5);
  const [width, setWidth] = useState(3);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">⚙️ Functions & Procedures</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Reusable blocks of code — write once, use many times.</p>

      <TopicSection title="The Recipe Card Analogy">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Alex's grandma has a recipe box. Each card has a recipe name, a list of ingredients, and instructions. When Alex wants cookies, they don't rewrite the recipe — they just grab the "Cookies" card and follow it!
        </p>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          A <strong>function/procedure</strong> is like a recipe card: you define it once with a name and ingredients (parameters), then call it whenever you need it.
        </p>
      </TopicSection>

      <TopicSection title="FUNCTION vs PROCEDURE">
        <div className="grid md:grid-cols-2 gap-4 my-4">
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-2">🔧 FUNCTION</h4>
            <p className="text-sm text-blue-700 dark:text-blue-300 mb-2">Returns a value. Like a calculator — you give it numbers, it gives you an answer.</p>
            <CodeBlock code={`def calculate_area(length, width):
    return length * width

result = calculate_area(5, 3)
print(result)   # 15`} />
          </div>
          <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
            <h4 className="font-bold text-purple-800 dark:text-purple-200 mb-2">📋 PROCEDURE</h4>
            <p className="text-sm text-purple-700 dark:text-purple-300 mb-2">Performs an action. Like a printer — you tell it to print, it just does it.</p>
            <CodeBlock code={`def print_welcome(name):
    print(f"Hello, {name}!")
    print("Welcome to the system.")

print_welcome("Alex")
# No value returned — just prints`} />
          </div>
        </div>

        <InfoBox>
          <strong>Key difference:</strong> Use a <strong>FUNCTION</strong> when you need a calculated result. Use a <strong>PROCEDURE</strong> when you just want something to happen (display, save, send, etc.).
        </InfoBox>
      </TopicSection>

      <TopicSection title="Parameters vs Arguments">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          These two words are often confused. Here's the simple difference:
        </p>
        <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1 mb-4 text-sm">
          <li><strong>Parameters</strong> = The placeholders in the function definition (the recipe's ingredient list)</li>
          <li><strong>Arguments</strong> = The actual values you pass when calling it (the real ingredients you use)</li>
        </ul>
        <CodeBlock title="Parameters vs Arguments"
          code={`def greet(first_name, last_name):    # first_name and last_name are PARAMETERS
    print(f"Hello {first_name} {last_name}")

greet("Alex", "Smith")                  # "Alex" and "Smith" are ARGUMENTS`}
        />
      </TopicSection>

      <TopicSection title="Interactive Area Calculator">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex flex-wrap gap-3 mb-3">
            <div>
              <label className="text-xs text-slate-500 block">Length</label>
              <input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-20 px-2 py-1 rounded border text-sm dark:bg-slate-900 dark:border-slate-600" />
            </div>
            <div>
              <label className="text-xs text-slate-500 block">Width</label>
              <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="w-20 px-2 py-1 rounded border text-sm dark:bg-slate-900 dark:border-slate-600" />
            </div>
          </div>
          <div className="p-3 rounded-lg bg-white dark:bg-slate-700 border dark:border-slate-600 text-center">
            <span className="text-sm text-slate-500">Area = </span>
            <span className="text-xl font-bold text-blue-600 dark:text-blue-400">{length * width}</span>
          </div>
          <CodeBlock code={`def calculate_area(length, width):
    return length * width

area = calculate_area(${length}, ${width})
print(area)   # ${length * width}`} />
        </div>
      </TopicSection>

      <TopicSection title="Local vs Global Variables (Again!)">
        <CodeBlock title="Scope example"
          code={`total = 0                    # GLOBAL

def add_bonus(score):
    bonus = 10               # LOCAL — only exists here
    return score + bonus

print(add_bonus(50))         # 60
# print(bonus)               # ERROR! bonus is local`}
        />
        <ExamTip>
          Past papers often ask: "Identify the local variables" or "Explain why using a local variable is better." The answer: local variables prevent accidental changes from other parts of the program and make the code easier to debug.
        </ExamTip>
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Write a function called calculate_average that takes three marks and returns their average.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`def calculate_average(m1, m2, m3):
    total = m1 + m2 + m3
    return total / 3`} />
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Give two benefits of using subprograms (functions/procedures).</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-300 mt-2">
                <li>Code reusability — write once, use many times</li>
                <li>Easier to debug — each subprogram can be tested independently</li>
                <li>Shorter, more readable code</li>
                <li>Easier maintenance — changes only needed in one place</li>
              </ul>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
