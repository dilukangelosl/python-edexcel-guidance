"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const pastPaperQuestions = [
  {
    year: "2023 May",
    topic: "Arrays & Algorithms",
    question: "Write a pseudocode algorithm to perform a linear search on an array of 100 names to find a specific name.",
    marks: 6,
    answer: `found = False
i = 0
REPEAT
    IF names[i] == target THEN
        found = True
    ELSE
        i = i + 1
    END IF
UNTIL found == True OR i == 100

IF found == True THEN
    OUTPUT "Found at position", i
ELSE
    OUTPUT "Not found"
END IF`,
    markingPoints: ["Initialise found and counter", "REPEAT/loop structure", "Check array element", "Increment counter", "Loop termination condition", "Output result"],
  },
  {
    year: "2022 Nov",
    topic: "File Handling",
    question: "A file 'students.txt' contains records in the format: Name,Score. Write pseudocode to read the file and count how many students scored 80 or above.",
    marks: 5,
    answer: `count = 0
OPENFILE "students.txt" FOR READ
WHILE NOT EOF("students.txt")
    READFILE "students.txt", line
    parts = line.split(",")
    score = INT(parts[1])
    IF score >= 80 THEN
        count = count + 1
    END IF
END WHILE
CLOSEFILE "students.txt"
OUTPUT count`,
    markingPoints: ["Initialise counter", "Open file for reading", "Loop until EOF", "Extract score from line", "Compare score to 80", "Increment counter", "Output count"],
  },
  {
    year: "2023 Jan",
    topic: "Validation",
    question: "A program asks for a student's age. Give two different validation checks that should be used and explain why each is needed.",
    marks: 4,
    answer: `Check 1: Type check
Reason: Ensures the input is a whole number, not text.

Check 2: Range check  
Reason: Ensures the age is reasonable (e.g., 5-100), preventing impossible values like 200 or -5.`,
    markingPoints: ["Type check + reason", "Range check + reason"],
  },
  {
    year: "2022 May",
    topic: "Functions",
    question: "Write a function called calculate_average that takes three test scores and returns their average. Then call it with scores 75, 80, and 90.",
    marks: 5,
    answer: `FUNCTION calculate_average(s1, s2, s3)
    total = s1 + s2 + s3
    average = total / 3
    RETURN average
END FUNCTION

result = calculate_average(75, 80, 90)
OUTPUT result`,
    markingPoints: ["Function header with parameters", "Calculate total", "Calculate average", "RETURN statement", "Function call with arguments"],
  },
];

export default function ExamPracticePage() {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  const reveal = (idx: number) => setRevealed((r) => ({ ...r, [idx]: !r[idx] }));

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">📝 Exam Practice</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Past paper style questions with model answers and marking points.</p>

      <ExamTip>
        <strong>Exam Strategy:</strong> Always read the question twice. Look for how many marks it's worth — that's how many points you need to make. For a 6-mark question, aim for 6 distinct marking points.
      </ExamTip>

      <div className="mb-6 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 flex items-center justify-between">
        <div>
          <p className="text-sm text-blue-700 dark:text-blue-300">Questions available</p>
          <p className="text-2xl font-bold text-blue-800 dark:text-blue-200">{pastPaperQuestions.length}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-blue-700 dark:text-blue-300">Total marks available</p>
          <p className="text-2xl font-bold text-blue-800 dark:text-blue-200">{pastPaperQuestions.reduce((a, q) => a + q.marks, 0)}</p>
        </div>
      </div>

      {pastPaperQuestions.map((q, idx) => (
        <div key={idx} className="mb-6">
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">{q.year} — {q.topic} ({q.marks} marks)</h3>
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-amber-800 dark:text-amber-200 font-medium mb-4">{q.question}</p>
            
            <button
              onClick={() => reveal(idx)}
              className="px-4 py-2 rounded-lg bg-amber-200 dark:bg-amber-800 text-amber-900 dark:text-amber-200 text-sm font-medium hover:bg-amber-300 dark:hover:bg-amber-700 transition-colors"
            >
              {revealed[idx] ? "🔼 Hide Answer" : "👁️ Show Answer & Marking Points"}
            </button>

            {revealed[idx] && (
              <div className="mt-4 space-y-4">
                <div>
                  <h5 className="font-semibold text-amber-800 dark:text-amber-300 text-sm mb-2">Model Answer:</h5>
                  <CodeBlock code={q.answer} />
                </div>
                <div>
                  <h5 className="font-semibold text-amber-800 dark:text-amber-300 text-sm mb-2">Marking Points ({q.marks} marks):</h5>
                  <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-300 space-y-1">
                    {q.markingPoints.map((mp, i) => (
                      <li key={i}>{mp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}

      <div className="mt-8">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-3">💡 Exam Tips Summary</h3>
        <div className="space-y-3 text-sm">
          <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
            <strong className="text-emerald-800 dark:text-emerald-200">Algorithm Questions (6+ marks):</strong>
            <ul className="list-disc list-inside text-emerald-700 dark:text-emerald-300 mt-1">
              <li>Always initialise counters/flags before the loop</li>
              <li>Use the correct loop type (FOR for known count, WHILE for condition-based)</li>
              <li>Include boundary checks (e.g., i &lt; 100)</li>
              <li>Output the result after the loop</li>
            </ul>
          </div>
          <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <strong className="text-blue-800 dark:text-blue-200">File Handling Questions:</strong>
            <ul className="list-disc list-inside text-blue-700 dark:text-blue-300 mt-1">
              <li>Always open AND close the file</li>
              <li>Use EOF check correctly in pseudocode</li>
              <li>Remember to strip newlines and split by comma for CSV</li>
            </ul>
          </div>
          <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
            <strong className="text-purple-800 dark:text-purple-200">Pseudocode vs Python:</strong>
            <ul className="list-disc list-inside text-purple-700 dark:text-purple-300 mt-1">
              <li>Edexcel uses: DECLARE, CONSTANT, FOR...TO...NEXT, WHILE...DO...ENDWHILE</li>
              <li>Cambridge uses: similar but check their command set</li>
              <li>Don't use Python-specific features (like list comprehensions) in pseudocode</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
