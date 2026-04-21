"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "Which data type would you use to store a person's age?",
    options: ["String", "Integer", "Real", "Boolean"],
    correct: 1,
    explanation: "Age is a whole number with no decimals, so INTEGER is correct.",
  },
  {
    question: "What is the difference between a variable and a constant?",
    options: ["A constant can change, a variable cannot", "A variable can change, a constant cannot", "There is no difference", "Constants are only numbers"],
    correct: 1,
    explanation: "Variables can change their value during program execution. Constants are fixed forever after being set.",
  },
  {
    question: "What will happen if you try to store 'hello' in an INTEGER variable?",
    options: ["It will work fine", "Runtime error / Type error", "The program will crash immediately", "It becomes 0"],
    correct: 1,
    explanation: "Storing text in a numeric variable causes a type mismatch runtime error.",
  },
];

function VariableBox({ name, value, type, color }: { name: string; value: string; type: string; color: string }) {
  return (
    <div className={`p-4 rounded-xl border-2 ${color} bg-white dark:bg-slate-800 flex flex-col items-center gap-1 min-w-[120px]`}>
      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{type}</span>
      <span className="font-mono font-bold text-lg">{name}</span>
      <span className="text-sm text-slate-600 dark:text-slate-300">= {value}</span>
    </div>
  );
}

export default function VariablesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">📦 Variables & Data Types</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Understanding storage, types, constants, and scope — based on past paper patterns.</p>

      <TopicSection title="The Lunchbox Analogy">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Imagine you're packing lunch for school. You have different containers:
        </p>
        <div className="flex flex-wrap gap-4 justify-center my-6">
          <VariableBox name="age" value="15" type="Integer" color="border-emerald-400" />
          <VariableBox name="price" value="4.99" type="Real" color="border-orange-400" />
          <VariableBox name="name" value="Alex" type="String" color="border-blue-400" />
          <VariableBox name="isRainy" value="True" type="Boolean" color="border-purple-400" />
        </div>
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
          Each container (variable) has a <strong>name</strong> (so you can find it), a <strong>type</strong> (what kind of thing it holds), and a <strong>value</strong> (what's actually inside). You wouldn't put soup in a sandwich bag — just like you wouldn't put text in an integer variable!
        </p>
      </TopicSection>

      <TopicSection title="The Five Data Types You Must Know">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
          {[
            { type: "INTEGER", desc: "Whole numbers: 5, -3, 0, 100", exam: "Age, count, score" },
            { type: "REAL", desc: "Decimal numbers: 3.14, -0.5, 99.99", exam: "Price, height, average" },
            { type: "STRING", desc: "Text: \"Hello\", \"Password123\"", exam: "Names, addresses, passwords" },
            { type: "BOOLEAN", desc: "True or False only", exam: "isValid, hasPassed, isRainy" },
            { type: "CHARACTER", desc: "Single letter or symbol: 'A', '7', '$'", exam: "Initial, grade, menu choice" },
          ].map((d) => (
            <div key={d.type} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <span className="font-bold text-blue-600 dark:text-blue-400 text-sm">{d.type}</span>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{d.desc}</p>
              <p className="text-xs text-slate-500 mt-1">💡 Exam: {d.exam}</p>
            </div>
          ))}
        </div>

        <CodeBlock title="Declaring and using variables in Python"
          code={`age = 15                  # Integer
price = 4.99              # Real (float in Python)
name = "Alex"             # String
is_rainy = True           # Boolean
initial = 'A'             # Character

# You can change a variable's value
age = 16                  # Now age is 16

# But you CANNOT change its type easily
# age = "sixteen"         # This would cause confusion!`}
        />

        <ExamTip>
          In Edexcel pseudocode, variables are often declared with their type: <code>DECLARE age : INTEGER</code>. In Python we just assign values directly — Python figures out the type automatically.
        </ExamTip>
      </TopicSection>

      <TopicSection title="Constants — Values That Never Change">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          A <strong>constant</strong> is like a carved stone — once set, it never changes. Why use them?
        </p>
        <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1 mb-4 text-sm">
          <li>If you use <code>PI = 3.14159</code> in 10 places, and it needs to change, you only change it once</li>
          <li>It prevents accidental changes</li>
          <li>It makes code easier to read and understand</li>
        </ul>

        <CodeBlock title="Constants in Python and pseudocode"
          code={`# Python convention: ALL_CAPS means "don't change this"
PI = 3.14159
MAX_STUDENTS = 30
SCHOOL_NAME = "Greenfield High"

# Edexcel pseudocode:
# CONST REAL PI
# SET PI TO 3.14159

# Trying to change a constant is bad practice:
# PI = 4          # Don't do this!`}
        />
      </TopicSection>

      <TopicSection title="Local vs Global Variables">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Variables have <strong>scope</strong> — they only exist in certain parts of your program.
        </p>

        <CodeBlock title="Local and Global scope"
          code={`total = 0            # GLOBAL variable — exists everywhere

def add_score(points):
    bonus = 5        # LOCAL variable — only exists inside this function
    return points + bonus

print(add_score(10))   # Prints 15
# print(bonus)         # ERROR! bonus doesn't exist here`}
        />

        <InfoBox>
          <strong>Global variables</strong> can be accessed from anywhere. <strong>Local variables</strong> only exist inside the function/procedure where they were created. Past papers love asking which variables are local vs global!
        </InfoBox>
      </TopicSection>

      <TopicSection title="Interactive Playground: Type Checker">
        <TypeChecker />
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Identify the data type</p>
            <p className="text-sm text-amber-700 dark:text-amber-300 mb-2">What is the most suitable data type for each of the following?</p>
            <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-300 space-y-1">
              <li>The number of students in a class</li>
              <li>Whether a light switch is on or off</li>
              <li>A person's email address</li>
              <li>The exact price of a meal</li>
            </ul>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-300 mt-2">
                <li>INTEGER (whole number)</li>
                <li>BOOLEAN (true/false)</li>
                <li>STRING (text)</li>
                <li>REAL (decimal)</li>
              </ul>
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Why use a constant?</p>
            <p className="text-sm text-amber-700 dark:text-amber-300 mb-2">A teacher uses <code>MAX_MARK = 100</code> in an exam program. Give two reasons why using a constant is better than writing <code>100</code> directly in the code.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-300 mt-2">
                <li>If the maximum mark changes, it only needs to be updated in one place</li>
                <li>It prevents accidental changes to the value during program execution</li>
                <li>It makes the code more readable — <code>MAX_MARK</code> is self-documenting</li>
              </ul>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}

function TypeChecker() {
  const [input, setInput] = useState("");

  const detectType = (val: string): string => {
    if (val === "True" || val === "False") return "BOOLEAN";
    if (val === "") return "???";
    if (!isNaN(Number(val)) && val.includes(".")) return "REAL";
    if (!isNaN(Number(val))) return "INTEGER";
    if (val.length === 1) return "CHARACTER";
    return "STRING";
  };

  const colorFor = (type: string) => {
    switch (type) {
      case "INTEGER": return "bg-emerald-100 border-emerald-400 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300";
      case "REAL": return "bg-orange-100 border-orange-400 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300";
      case "BOOLEAN": return "bg-purple-100 border-purple-400 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300";
      case "CHARACTER": return "bg-pink-100 border-pink-400 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300";
      default: return "bg-blue-100 border-blue-400 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
    }
  };

  const detected = detectType(input.trim());

  return (
    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
      <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">Type any value below and see what data type Python would give it:</p>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Try: 42, 3.14, Hello, True, A"
        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
      />
      {input && (
        <div className={`inline-block px-4 py-2 rounded-lg border-2 font-bold text-lg ${colorFor(detected)}`}>
          Detected type: {detected}
        </div>
      )}
    </div>
  );
}
