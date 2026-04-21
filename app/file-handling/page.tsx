"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "What mode do you use to ADD to an existing file without deleting it?",
    options: ["'r'", "'w'", "'a'", "'x'"],
    correct: 2,
    explanation: "'a' = append mode. It adds to the end without deleting existing content.",
  },
  {
    question: "What happens if you open a file in 'w' mode and it already exists?",
    options: ["It gives an error", "It appends to the file", "It deletes the old content", "It ignores the file"],
    correct: 2,
    explanation: "'w' = write mode. It OVERWRITES (deletes) any existing content.",
  },
];

export default function FileHandlingPage() {
  const [mode, setMode] = useState<"r" | "w" | "a">("r");

  const modeExplanations = {
    r: { title: "Read Mode ('r')", desc: "Opens file for reading only. File must exist or error occurs.", example: `file = open("scores.txt", "r")
content = file.read()
print(content)
file.close()` },
    w: { title: "Write Mode ('w')", desc: "Opens file for writing. CREATES new file or OVERWRITES existing content.", example: `file = open("scores.txt", "w")
file.write("Alex, 85\\n")
file.write("Sam, 92\\n")
file.close()` },
    a: { title: "Append Mode ('a')", desc: "Opens file for writing. ADDS to end without deleting existing content.", example: `file = open("scores.txt", "a")
file.write("Kim, 78\\n")
file.close()` },
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">📁 File Handling</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Reading from and writing to text files — permanent storage.</p>

      <TopicSection title="Why Use Files?">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Variables and arrays lose their data when the program ends. If Alex wants to save the class test scores permanently, they need to write them to a <strong>file</strong> on the computer's hard drive.
        </p>
        <ul className="list-disc list-inside text-slate-600 dark:text-slate-300 space-y-1 text-sm">
          <li>Files keep data even after the computer is turned off</li>
          <li>Multiple programs can share the same file</li>
          <li>Data can be edited with other programs (like Notepad or Excel)</li>
        </ul>
      </TopicSection>

      <TopicSection title="File Modes">
        <div className="flex gap-2 mb-4">
          {(["r", "w", "a"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-3 py-1 rounded-lg text-sm font-medium ${mode === m ? "bg-blue-600 text-white" : "bg-white dark:bg-slate-700 border dark:border-slate-600 text-slate-600 dark:text-slate-300"}`}
            >
              '{m}' Mode
            </button>
          ))}
        </div>
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
          <h4 className="font-bold text-slate-800 dark:text-slate-200 mb-1">{modeExplanations[mode].title}</h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{modeExplanations[mode].desc}</p>
          <CodeBlock code={modeExplanations[mode].example} />
        </div>
      </TopicSection>

      <TopicSection title="CSV Files (Comma-Separated Values)">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          CSV is a common format for storing tables in text files. Each line is a row, and commas separate columns:
        </p>
        <CodeBlock title="scores.csv"
          code={`Name,Score,Grade
Alex,85,B
Sam,92,A
Kim,78,C`} />
        <CodeBlock title="Reading a CSV file"
          code={`file = open("scores.csv", "r")
header = file.readline()         # Skip the header line

for line in file:
    line = line.strip()          # Remove newline
    parts = line.split(",")      # Split by comma
    name = parts[0]
    score = int(parts[1])
    grade = parts[2]
    print(f"{name}: {score} ({grade})")

file.close()`} />
      </TopicSection>

      <TopicSection title="Writing to a File">
        <CodeBlock title="Write exam scores to file"
          code={`file = open("results.txt", "w")

for i in range(3):
    name = input("Enter name: ")
    score = int(input("Enter score: "))
    file.write(name + "," + str(score) + "\\n")

file.close()
print("Results saved!")`} />
        <ExamTip>
          Remember to convert numbers to strings with str() before writing! You can only write strings to a text file.
        </ExamTip>
      </TopicSection>

      <TopicSection title="Reading Line by Line">
        <CodeBlock title="Read and process each line"
          code={`file = open("data.txt", "r")

line = file.readline()
while line != "":
    line = line.strip()          # Remove \\n
    print("Processing:", line)
    line = file.readline()

file.close()`} />
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. A program writes "scores.txt" using mode 'w'. The file already has 50 lines. How many lines does it have after?</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">Only the new lines written — the old 50 lines are <strong>deleted</strong>. 'w' overwrites everything.</p>
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Write pseudocode to read names and scores from "data.txt" (format: "Name,Score") and print each name with their score.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`file = open("data.txt", "r")
for line in file:
    parts = line.strip().split(",")
    print(parts[0] + ": " + parts[1])
file.close()`} />
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
