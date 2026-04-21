"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "What does word[0] return for word = 'HELLO'?",
    options: ["H", "E", "HELLO", "Error"],
    correct: 0,
    explanation: "String indexing starts at 0, so word[0] is the first character 'H'.",
  },
  {
    question: "How do you get the length of a string in Python?",
    options: ["length(string)", "string.length()", "len(string)", "size(string)"],
    correct: 2,
    explanation: "Python uses len(string) for all sequence types (strings, lists, etc.).",
  },
];

export default function StringsPage() {
  const [input, setInput] = useState("COMPUTER SCIENCE");

  const stringMethods = [
    { name: "Length", code: `len("${input}")`, result: input.length },
    { name: "Upper Case", code: `"${input}".upper()`, result: input.toUpperCase() },
    { name: "Lower Case", code: `"${input}".lower()`, result: input.toLowerCase() },
    { name: "First 3 chars", code: `"${input}"[0:3]`, result: input.slice(0, 3) },
    { name: "Last 4 chars", code: `"${input}"[-4:]`, result: input.slice(-4) },
    { name: "Replace 'E' with 'X'", code: `"${input}".replace("E", "X")`, result: input.replace(/E/g, "X") },
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">📝 String Manipulation</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Working with text: length, slicing, case conversion, and more.</p>

      <TopicSection title="A String is an Array of Characters">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Think of a string like a row of lockers, each holding one letter:
        </p>
        <div className="flex gap-1 justify-center my-4">
          {"HELLO".split("").map((c, i) => (
            <div key={i} className="w-10 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 border-2 border-indigo-300 dark:border-indigo-700 flex flex-col items-center justify-center">
              <span className="text-lg font-bold text-indigo-700 dark:text-indigo-300">{c}</span>
              <span className="text-[10px] text-slate-500">[{i}]</span>
            </div>
          ))}
        </div>
        <CodeBlock title="Accessing characters"
          code={`word = "HELLO"
print(word[0])     # H
print(word[1])     # E
print(word[4])     # O
print(word[-1])    # O (last character)`}
        />
      </TopicSection>

      <TopicSection title="String Length & Slicing">
        <CodeBlock title="Common string operations"
          code={`text = "Hello World"

# Length
print(len(text))        # 11

# Slicing [start:end]
print(text[0:5])        # Hello
print(text[6:11])       # World
print(text[:5])         # Hello (start at 0)
print(text[6:])         # World (to the end)
print(text[-5:])        # World (last 5 characters)

# Case conversion
print(text.upper())     # HELLO WORLD
print(text.lower())     # hello world`}
        />
      </TopicSection>

      <TopicSection title="Interactive String Lab">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Enter a string:</label>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value || " ")}
            className="w-full mt-1 px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-600 text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
            {stringMethods.map((m) => (
              <div key={m.name} className="p-2 rounded-lg bg-white dark:bg-slate-700 border dark:border-slate-600 text-sm">
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">{m.code}</div>
                <div className="font-bold text-indigo-600 dark:text-indigo-400">{String(m.result)}</div>
              </div>
            ))}
          </div>
        </div>
      </TopicSection>

      <TopicSection title="String Concatenation">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Joining strings together using <code>+</code>:
        </p>
        <CodeBlock code={`first = "Alex"
last = "Smith"
full = first + " " + last
print(full)          # Alex Smith

# You can only concatenate strings with strings!
# This causes an ERROR:
# print("Score: " + 50)    # ERROR!

# Fix: convert number to string
print("Score: " + str(50))   # Score: 50`} />
      </TopicSection>

      <TopicSection title="ASCII Values (ord and chr)">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Every character has a numeric code. <code>ord()</code> gets the code, <code>chr()</code> gets the character:
        </p>
        <CodeBlock code={`print(ord("A"))      # 65
print(ord("a"))      # 97
print(chr(66))       # B
print(chr(48))       # 0

# Useful for validation!
if ord("5") >= 48 and ord("5") <= 57:
    print("It's a digit!")`} />
        <ExamTip>
          Common exam question: "Write pseudocode to check if a character is a digit." Answer: Get ASCII code and check if it's between 48 and 57.
        </ExamTip>
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. What is the output of: print("HELLO"[-1])?</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">"O" — negative indexing starts from the end.</p>
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Write a loop that prints each character of a string on a new line.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`text = "HELLO"
for i in range(len(text)):
    print(text[i])`} />
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
