"use client";

import React from "react";
import Link from "next/link";

const topics = [
  { href: "/variables", title: "Variables & Data Types", emoji: "📦", desc: "Integers, reals, booleans, strings, constants, and scope", color: "bg-emerald-500" },
  { href: "/operators", title: "Operators", emoji: "➕", desc: "Arithmetic, relational, and logical operators with MOD and DIV", color: "bg-orange-500" },
  { href: "/selection", title: "Selection (IF/CASE)", emoji: "🔀", desc: "IF statements, ELSE, nested IFs, and CASE/SWITCH structures", color: "bg-pink-500" },
  { href: "/iteration", title: "Iteration (Loops)", emoji: "🔄", desc: "FOR, WHILE, and REPEAT-UNTIL loops with trace tables", color: "bg-purple-500" },
  { href: "/arrays", title: "Arrays", emoji: "📚", desc: "1D & 2D arrays, bubble sort, and linear search with animations", color: "bg-blue-500" },
  { href: "/functions", title: "Functions & Procedures", emoji: "⚙️", desc: "Parameters, return values, local vs global variables", color: "bg-cyan-500" },
  { href: "/strings", title: "String Manipulation", emoji: "🔤", desc: "Length, substring, case conversion, concatenation", color: "bg-teal-500" },
  { href: "/file-handling", title: "File Handling", emoji: "📁", desc: "Reading from and writing to text files in Python", color: "bg-indigo-500" },
  { href: "/validation", title: "Validation & Testing", emoji: "✅", desc: "Range checks, presence checks, normal/boundary/erroneous data", color: "bg-lime-600" },
  { href: "/binary", title: "Binary & Hex", emoji: "0️⃣", desc: "Number systems, conversions, and binary arithmetic", color: "bg-slate-600" },
  { href: "/logic-gates", title: "Logic Gates", emoji: "🚪", desc: "AND, OR, NOT, XOR gates and truth tables", color: "bg-red-500" },
  { href: "/computer-systems", title: "Computer Systems", emoji: "🖥️", desc: "CPU, memory, Von Neumann, translators, and software", color: "bg-yellow-600" },
  { href: "/networks", title: "Networks & Security", emoji: "🌐", desc: "LAN/WAN, topologies, protocols, threats, and protection", color: "bg-sky-600" },
  { href: "/sql", title: "SQL & Databases", emoji: "🗄️", desc: "SELECT, FROM, WHERE, ORDER BY with real examples", color: "bg-violet-600" },
  { href: "/passpaper-guidance", title: "Passpaper Guidance", emoji: "📋", desc: "Breakdown of real 2023 exam last questions with model answers", color: "bg-rose-600" },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3 tracking-tight">
            🐍 Python Arrays Adventure
          </h1>
          <p className="text-lg text-blue-100 mb-1">
            Story-driven, interactive revision for absolute beginners
          </p>
          <p className="text-sm text-blue-200">
            Aligned with Edexcel IGCSE Computer Science (4CP0) · Past-paper focused
          </p>
          <p className="text-xs text-blue-300 mt-2">
            Created by Diluk Angelo
          </p>
        </div>
      </div>

      {/* Progress bar hint */}
      <div className="max-w-4xl mx-auto px-6 py-6">
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-4 flex items-center gap-3">
          <span className="text-2xl">💡</span>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            <strong>New here?</strong> Start with{" "}
            <Link href="/variables" className="text-blue-600 dark:text-blue-400 font-semibold underline">Variables & Types</Link>{" "}
            and work your way down. Each topic has a story, interactive demos, quizzes, and exam-style questions.
          </p>
        </div>
      </div>

      {/* Topic Grid */}
      <div className="max-w-4xl mx-auto px-6 pb-16">
        <h2 className="text-xl font-bold mb-4 text-slate-800 dark:text-slate-100">📚 All Topics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topics.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group block bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 p-5 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-700 transition-all"
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg ${t.color} flex items-center justify-center text-white text-lg shrink-0 shadow-sm`}>
                  {t.emoji}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {t.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{t.desc}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
