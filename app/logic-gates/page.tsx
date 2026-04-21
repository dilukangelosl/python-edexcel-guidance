"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

type Gate = "AND" | "OR" | "NOT" | "XOR";

function LogicGateDemo() {
  const [gate, setGate] = useState<Gate>("AND");
  const [a, setA] = useState(0);
  const [b, setB] = useState(0);

  const getOutput = () => {
    switch (gate) {
      case "AND": return a & b;
      case "OR": return a | b;
      case "XOR": return a ^ b;
      case "NOT": return a === 0 ? 1 : 0;
    }
  };

  const output = getOutput();

  const truthTables: Record<Gate, string> = {
    AND: `A B | Output
0 0 |   0
0 1 |   0
1 0 |   0
1 1 |   1`,
    OR: `A B | Output
0 0 |   0
0 1 |   1
1 0 |   1
1 1 |   1`,
    XOR: `A B | Output
0 0 |   0
0 1 |   1
1 0 |   1
1 1 |   0`,
    NOT: `A | Output
0 |   1
1 |   0`,
  };

  const descriptions: Record<Gate, string> = {
    AND: "Output is 1 ONLY if BOTH inputs are 1. Like two switches in series — both must be on for the light to work.",
    OR: "Output is 1 if EITHER input is 1. Like two switches in parallel — either one turns on the light.",
    XOR: "Output is 1 if inputs are DIFFERENT. 'Exclusive OR' — only one can be on, not both.",
    NOT: "Output is the OPPOSITE of input. A simple inverter.",
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {(["AND", "OR", "XOR", "NOT"] as Gate[]).map((g) => (
          <button key={g} onClick={() => { setGate(g); setA(0); setB(0); }} className={`px-3 py-1 rounded-lg text-sm font-medium ${gate === g ? "bg-blue-600 text-white" : "bg-white dark:bg-slate-700 border dark:border-slate-600 text-slate-600 dark:text-slate-300"}`}>
            {g}
          </button>
        ))}
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300">{descriptions[gate]}</p>

      <div className="flex items-center gap-4">
        <button onClick={() => setA(a === 0 ? 1 : 0)} className={`w-12 h-12 rounded-lg font-bold text-lg ${a === 1 ? "bg-emerald-500 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-600"}`}>{a}</button>
        {gate !== "NOT" && (
          <>
            <span className="text-sm text-slate-500">{gate}</span>
            <button onClick={() => setB(b === 0 ? 1 : 0)} className={`w-12 h-12 rounded-lg font-bold text-lg ${b === 1 ? "bg-emerald-500 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-600"}`}>{b}</button>
          </>
        )}
        <span className="text-sm text-slate-500">=</span>
        <div className={`w-12 h-12 rounded-lg font-bold text-lg flex items-center justify-center ${output === 1 ? "bg-blue-500 text-white" : "bg-slate-200 dark:bg-slate-700 text-slate-600"}`}>{output}</div>
      </div>

      <CodeBlock title={`${gate} Truth Table`} code={truthTables[gate]} />
    </div>
  );
}

const quizzes = [
  {
    question: "What is the output of AND gate when A=1 and B=0?",
    options: ["0", "1", "Error", "Depends"],
    correct: 0,
    explanation: "AND requires BOTH inputs to be 1. Since B=0, output is 0.",
  },
  {
    question: "Which gate outputs 1 when inputs are different?",
    options: ["AND", "OR", "XOR", "NOT"],
    correct: 2,
    explanation: "XOR (Exclusive OR) outputs 1 only when the two inputs are different.",
  },
  {
    question: "A NOT gate has one input of 0. What is the output?",
    options: ["0", "1", "Undefined", "Same as input"],
    correct: 1,
    explanation: "NOT inverts the input. 0 becomes 1, and 1 becomes 0.",
  },
];

export default function LogicGatesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">🚪 Logic Gates</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">The building blocks of digital circuits — AND, OR, NOT, and XOR.</p>

      <TopicSection title="What are Logic Gates?">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          <strong>Logic gates</strong> are electronic circuits that perform basic logical operations on binary inputs. They're the fundamental building blocks of every computer chip, from your phone to a supercomputer.
        </p>
        <InfoBox>
          CPUs contain billions of logic gates working together. A simple calculator uses thousands; a modern processor uses billions.
        </InfoBox>
      </TopicSection>

      <TopicSection title="Interactive Logic Gate Lab">
        <LogicGateDemo />
      </TopicSection>

      <TopicSection title="Logic Gate Symbols">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          {[
            { name: "AND", shape: "D-shaped", desc: "Both inputs must be 1" },
            { name: "OR", shape: "Curved input", desc: "At least one input is 1" },
            { name: "NOT", shape: "Triangle + bubble", desc: "Inverts the input" },
            { name: "XOR", shape: "Curved + extra line", desc: "Exactly one input is 1" },
          ].map((g) => (
            <div key={g.name} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-center">
              <div className="font-bold text-slate-800 dark:text-slate-200">{g.name}</div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{g.shape}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">{g.desc}</div>
            </div>
          ))}
        </div>
      </TopicSection>

      <TopicSection title="Combining Gates">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Complex circuits are built by combining simple gates. For example, a half-adder uses one XOR and one AND gate to add two bits:
        </p>
        <CodeBlock code={`Input A ----+----[XOR]---- Sum
            |      |
Input B ----+----[AND]---- Carry

A  B | Sum Carry
0  0 |  0    0
0  1 |  1    0
1  0 |  1    0
1  1 |  0    1   (1+1=10 in binary)`} />
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Complete the truth table for an AND gate.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`A B | Output
0 0 |   0
0 1 |   0
1 0 |   0
1 1 |   1`} />
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. A security system unlocks if fingerprint AND password are correct. Which gate represents this?</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2"><strong>AND gate</strong> — both conditions (fingerprint correct AND password correct) must be true for the output (unlock) to be true.</p>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
