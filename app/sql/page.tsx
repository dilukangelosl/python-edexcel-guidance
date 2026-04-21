"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const sampleData = [
  { id: 1, name: "Alex", subject: "Math", score: 85 },
  { id: 2, name: "Ben", subject: "Science", score: 72 },
  { id: 3, name: "Charlie", subject: "Math", score: 91 },
  { id: 4, name: "Diana", subject: "English", score: 88 },
  { id: 5, name: "Ella", subject: "Math", score: 65 },
];

type QueryType = "all" | "math" | "high" | "sorted" | "average";

function SQLDemo() {
  const [query, setQuery] = useState<QueryType>("all");

  const queries: Record<QueryType, { sql: string; filter: (row: typeof sampleData[0]) => boolean; sort?: (a: typeof sampleData[0], b: typeof sampleData[0]) => number }> = {
    all: { sql: "SELECT * FROM Students;", filter: () => true },
    math: { sql: "SELECT * FROM Students WHERE Subject = 'Math';", filter: (r) => r.subject === "Math" },
    high: { sql: "SELECT * FROM Students WHERE Score >= 80;", filter: (r) => r.score >= 80 },
    sorted: { sql: "SELECT * FROM Students ORDER BY Score DESC;", filter: () => true, sort: (a, b) => b.score - a.score },
    average: { sql: "SELECT AVG(Score) FROM Students;", filter: () => true },
  };

  const current = queries[query];
  let results = sampleData.filter(current.filter);
  if (current.sort) results = [...results].sort(current.sort);

  const avg = Math.round(sampleData.reduce((a, r) => a + r.score, 0) / sampleData.length);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {(["all", "math", "high", "sorted", "average"] as QueryType[]).map((q) => (
          <button key={q} onClick={() => setQuery(q)} className={`px-3 py-1 rounded-lg text-sm font-medium ${query === q ? "bg-blue-600 text-white" : "bg-white dark:bg-slate-700 border dark:border-slate-600 text-slate-600 dark:text-slate-300"}`}>
            {q === "all" ? "SELECT *" : q === "math" ? "WHERE" : q === "high" ? ">= 80" : q === "sorted" ? "ORDER BY" : "AVG"}
          </button>
        ))}
      </div>

      <CodeBlock code={current.sql} />

      {query === "average" ? (
        <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-center">
          <div className="text-3xl font-bold text-emerald-700 dark:text-emerald-300">{avg}</div>
          <div className="text-sm text-emerald-600 dark:text-emerald-400">Average Score</div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800">
                <th className="text-left p-2 border dark:border-slate-700">ID</th>
                <th className="text-left p-2 border dark:border-slate-700">Name</th>
                <th className="text-left p-2 border dark:border-slate-700">Subject</th>
                <th className="text-left p-2 border dark:border-slate-700">Score</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="p-2 border dark:border-slate-700 font-mono">{r.id}</td>
                  <td className="p-2 border dark:border-slate-700">{r.name}</td>
                  <td className="p-2 border dark:border-slate-700">{r.subject}</td>
                  <td className="p-2 border dark:border-slate-700">{r.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const quizzes = [
  {
    question: "Which SQL keyword is used to filter rows?",
    options: ["SELECT", "WHERE", "FROM", "ORDER BY"],
    correct: 1,
    explanation: "WHERE filters rows based on a condition. SELECT chooses columns, FROM chooses the table.",
  },
  {
    question: "What does ORDER BY Score DESC do?",
    options: ["Sorts from lowest to highest", "Sorts from highest to lowest", "Filters scores above average", "Deletes low scores"],
    correct: 1,
    explanation: "DESC = descending (highest first). ASC = ascending (lowest first).",
  },
  {
    question: "Which SQL command retrieves only unique values?",
    options: ["UNIQUE", "DISTINCT", "ONLY", "GROUP"],
    correct: 1,
    explanation: "SELECT DISTINCT Subject FROM Students; returns each subject only once.",
  },
];

export default function SQLPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">🗄️ SQL & Databases</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Querying databases with SELECT, WHERE, ORDER BY, and more.</p>

      <TopicSection title="What is a Database?">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          A <strong>database</strong> is an organised collection of data. A <strong>table</strong> stores data in rows (records) and columns (fields). <strong>SQL</strong> (Structured Query Language) is the language we use to ask questions of the database.
        </p>
        <InfoBox>
          Think of a table like a spreadsheet: each row is one student, each column is one piece of information about them.
        </InfoBox>
      </TopicSection>

      <TopicSection title="Interactive SQL Lab">
        <SQLDemo />
      </TopicSection>

      <TopicSection title="Essential SQL Commands">
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">SELECT — Choose columns</h4>
            <CodeBlock code={`SELECT Name, Score FROM Students;`} />
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">WHERE — Filter rows</h4>
            <CodeBlock code={`SELECT * FROM Students WHERE Subject = 'Math';`} />
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">ORDER BY — Sort results</h4>
            <CodeBlock code={`SELECT * FROM Students ORDER BY Score DESC;`} />
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">Aggregate Functions</h4>
            <CodeBlock code={`SELECT COUNT(*) FROM Students;       -- Number of rows
SELECT AVG(Score) FROM Students;     -- Average score
SELECT MAX(Score) FROM Students;     -- Highest score
SELECT MIN(Score) FROM Students;     -- Lowest score`} />
          </div>
        </div>
      </TopicSection>

      <TopicSection title="Relational Databases">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Instead of one giant table, relational databases split data into multiple linked tables using <strong>primary keys</strong> and <strong>foreign keys</strong>.
        </p>
        <CodeBlock title="Two related tables"
          code={`Students table:          Marks table:
StudentID | Name         MarkID | StudentID | Subject | Score
----------|--------       -------|-----------|---------|------
1         | Alex           1    | 1         | Math    | 85
2         | Ben            2    | 1         | Science | 72

-- Join them together:
SELECT Students.Name, Marks.Subject, Marks.Score
FROM Students
INNER JOIN Marks ON Students.StudentID = Marks.StudentID;`} />
        <ExamTip>
          <strong>Primary Key:</strong> A unique identifier for each row (e.g., StudentID). <strong>Foreign Key:</strong> A column that links to a primary key in another table (e.g., Marks.StudentID).
        </ExamTip>
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Write an SQL query to display all students who scored more than 80.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`SELECT * FROM Students WHERE Score > 80;`} />
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Write an SQL query to find the highest score in the table.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`SELECT MAX(Score) FROM Students;`} />
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
