"use client";

import React from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "What does the CPU stand for?",
    options: ["Central Processing Unit", "Computer Processing Unit", "Central Power Unit", "Central Program Utility"],
    correct: 0,
    explanation: "CPU = Central Processing Unit. It's the 'brain' of the computer.",
  },
  {
    question: "Which component stores data temporarily while the computer is running?",
    options: ["Hard disk", "RAM", "ROM", "DVD"],
    correct: 1,
    explanation: "RAM (Random Access Memory) is volatile memory — data is lost when power is turned off.",
  },
  {
    question: "In the Von Neumann architecture, what is the 'bus'?",
    options: ["A type of memory", "A set of wires connecting components", "A storage device", "A type of CPU"],
    correct: 1,
    explanation: "The bus is a communication pathway (wires) that connects the CPU, memory, and I/O devices.",
  },
];

export default function ComputerSystemsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">🖥️ Computer Systems</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">CPU, memory, buses, storage, and the Von Neumann architecture.</p>

      <TopicSection title="The Von Neumann Architecture">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Nearly all modern computers follow the <strong>Von Neumann architecture</strong>, named after mathematician John von Neumann. It has four key components:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          {[
            { name: "CPU", desc: "Fetches, decodes, and executes instructions" },
            { name: "Memory (RAM)", desc: "Stores data and instructions temporarily" },
            { name: "Input Devices", desc: "Send data INTO the computer (keyboard, mouse, scanner)" },
            { name: "Output Devices", desc: "Get data OUT of the computer (monitor, printer, speakers)" },
          ].map((c) => (
            <div key={c.name} className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <div className="font-bold text-blue-800 dark:text-blue-200">{c.name}</div>
              <div className="text-xs text-blue-700 dark:text-blue-300 mt-1">{c.desc}</div>
            </div>
          ))}
        </div>
        <InfoBox>
          The <strong>bus</strong> connects all components. It carries data, addresses, and control signals between the CPU and memory.
        </InfoBox>
      </TopicSection>

      <TopicSection title="CPU Components">
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">ALU (Arithmetic Logic Unit)</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Performs all mathematical calculations and logical comparisons (AND, OR, NOT).</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">CU (Control Unit)</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Directs operations. It fetches instructions from memory, decodes them, and tells other components what to do.</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">Registers</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Tiny, super-fast memory locations inside the CPU that hold data being processed right now.</p>
          </div>
        </div>
        <ExamTip>
          <strong>Fetch-Decode-Execute Cycle:</strong> The CPU repeatedly fetches an instruction from memory, decodes what it means, and executes it. This happens billions of times per second!
        </ExamTip>
      </TopicSection>

      <TopicSection title="Memory Types">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">RAM (Random Access Memory)</h4>
            <ul className="list-disc list-inside text-sm text-emerald-700 dark:text-emerald-300 space-y-1">
              <li>Volatile — data lost when power off</li>
              <li>Read AND write</li>
              <li>Holds currently running programs</li>
              <li>Measured in GB (4GB, 8GB, 16GB...)</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
            <h4 className="font-bold text-purple-800 dark:text-purple-200 mb-2">ROM (Read Only Memory)</h4>
            <ul className="list-disc list-inside text-sm text-purple-700 dark:text-purple-300 space-y-1">
              <li>Non-volatile — data kept without power</li>
              <li>Read only (cannot be changed)</li>
              <li>Stores bootloader (starts the computer)</li>
              <li>Measured in MB (much smaller than RAM)</li>
            </ul>
          </div>
        </div>
      </TopicSection>

      <TopicSection title="Storage vs Memory">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800">
                <th className="text-left p-2 border dark:border-slate-700">Feature</th>
                <th className="text-left p-2 border dark:border-slate-700">RAM</th>
                <th className="text-left p-2 border dark:border-slate-700">Hard Disk/SSD</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="p-2 border dark:border-slate-700 font-medium">Speed</td><td className="p-2 border dark:border-slate-700">Very fast (nanoseconds)</td><td className="p-2 border dark:border-slate-700">Slower (milliseconds)</td></tr>
              <tr><td className="p-2 border dark:border-slate-700 font-medium">Volatility</td><td className="p-2 border dark:border-slate-700">Volatile (lost on power off)</td><td className="p-2 border dark:border-slate-700">Non-volatile</td></tr>
              <tr><td className="p-2 border dark:border-slate-700 font-medium">Capacity</td><td className="p-2 border dark:border-slate-700">Smaller (GB)</td><td className="p-2 border dark:border-slate-700">Larger (TB)</td></tr>
              <tr><td className="p-2 border dark:border-slate-700 font-medium">Cost</td><td className="p-2 border dark:border-slate-700">Expensive per GB</td><td className="p-2 border dark:border-slate-700">Cheap per GB</td></tr>
            </tbody>
          </table>
        </div>
      </TopicSection>

      <TopicSection title="Translators">
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">Compiler</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Translates the ENTIRE program at once into machine code. Creates an executable file. If there's an error, it reports all errors after checking the whole program.</p>
          </div>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-slate-800 dark:text-slate-200">Interpreter</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">Translates and executes ONE line at a time. Stops immediately when it finds an error. Python uses an interpreter.</p>
          </div>
        </div>
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Describe the role of the ALU in the CPU.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">The ALU performs arithmetic operations (addition, subtraction) and logical operations (AND, OR, NOT, comparisons). It is where all calculations happen.</p>
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Give one difference between RAM and ROM.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">RAM is volatile (data lost when power off) and read/write. ROM is non-volatile (data kept without power) and read-only.</p>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
