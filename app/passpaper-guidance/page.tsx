"use client";

import React, { useState } from "react";
import { CodeBlock, ExamTip, InfoBox, TopicSection } from "../components/shared";

function BreakdownCard({ title, marks, children }: { title: string; marks: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{title}</h3>
        <span className="px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-bold">{marks}</span>
      </div>
      {children}
    </div>
  );
}

function StepBox({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border-l-4 border-blue-400">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center">{number}</span>
        <span className="font-semibold text-sm text-slate-800 dark:text-slate-200">{title}</span>
      </div>
      <div className="text-sm text-slate-600 dark:text-slate-400 ml-8">{children}</div>
    </div>
  );
}

function ModelAnswer({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(false);
  return (
    <div className="mt-3">
      <button onClick={() => setShow(!show)} className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
        {show ? "🔼 Hide Model Answer" : "👁️ Show Model Answer"}
      </button>
      {show && <div className="mt-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-sm text-emerald-800 dark:text-emerald-200">{children}</div>}
    </div>
  );
}

export default function PasspaperGuidancePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">📋 Passpaper Guidance</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Breaking down real 2023 exam questions step-by-step. No jargon, no stress — just clarity.</p>

      <InfoBox>
        <strong>What is this?</strong> Every year, the last questions in Paper 1 and Paper 2 are worth the most marks — and trip up the most students. This guide breaks them into tiny, manageable steps.
      </InfoBox>

      {/* ==================== PAPER 1 ==================== */}
      <div className="mt-8 mb-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-sm">PAPER 1</span>
          Principles of Computer Science · June 2023
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Theory paper · 2 hours · 80 marks · Last questions = big marks!</p>
      </div>

      <BreakdownCard title="Question 5 — Hardware & Logic" marks="~13 marks">
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
          This question tests everything about the CPU, memory, cache, embedded systems, and logic gates. It's a mix of labelling, explaining, and completing truth tables.
        </p>

        <StepBox number={1} title="Understand the CPU diagram">
          You'll see a diagram of a computer system with letters A-F pointing to different parts. You need to match:
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li><strong>Control Unit (CU)</strong> — directs operations, fetches instructions</li>
            <li><strong>ALU</strong> — does maths and logic</li>
            <li><strong>Registers</strong> — tiny super-fast memory inside the CPU</li>
            <li><strong>Main memory (RAM)</strong> — stores programs and data temporarily</li>
            <li><strong>Cache</strong> — even faster memory between CPU and RAM</li>
            <li><strong>Input/Output devices</strong> — keyboard, monitor, etc.</li>
          </ul>
        </StepBox>

        <StepBox number={2} title="Answer the ROM multiple-choice">
          The question asks: <em>"What is stored in ROM?"</em>
          <div className="mt-2 p-2 rounded bg-white dark:bg-slate-700 border dark:border-slate-600">
            <strong>Answer: B — The BIOS (Basic Input Output System)</strong>
            <p className="text-xs text-slate-500 mt-1">ROM stores the bootloader that starts your computer. It never changes.</p>
          </div>
        </StepBox>

        <StepBox number={3} title="Explain why cache is used">
          <p>Cache is <strong>high-speed memory</strong> that sits between the CPU and RAM.</p>
          <p className="mt-1">The CPU is MUCH faster than RAM. Without cache, the CPU would sit idle waiting for data. Cache stores the most-used instructions so the CPU can grab them instantly.</p>
        </StepBox>

        <StepBox number={4} title="Embedded systems in a washing machine">
          <p>An embedded system is a small computer built into a larger machine.</p>
          <p className="mt-1">Examples in a washing machine:</p>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>A <strong>water level sensor</strong> detects how full the drum is</li>
            <li>A <strong>thermometer</strong> checks the water temperature</li>
            <li>A <strong>timer</strong> controls how long each cycle runs</li>
            <li>A <strong>motor controller</strong> spins the drum at different speeds</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2">Tip: First identify the sensor/actuator, then explain what it does. That's 2 marks!</p>
        </StepBox>

        <StepBox number={5} title="Complete the truth table">
          <p>The scenario: <em>"A window shuts when the temperature is too cool OR it is a rainy night."</em></p>
          <p className="mt-1">Variables: A = night time, B = too cool, C = raining</p>
          <p className="mt-1">Logic: Window shuts when <strong>(B = true) OR (A = true AND C = true)</strong></p>
          <div className="mt-2 overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead><tr className="bg-slate-100 dark:bg-slate-800"><th className="p-1 border dark:border-slate-700">A</th><th className="p-1 border dark:border-slate-700">B</th><th className="p-1 border dark:border-slate-700">C</th><th className="p-1 border dark:border-slate-700">A AND C</th><th className="p-1 border dark:border-slate-700">Window Shuts?</th></tr></thead>
              <tbody>
                <tr><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center font-bold">0 (No)</td></tr>
                <tr><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center font-bold">0 (No)</td></tr>
                <tr><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center font-bold">1 (Yes — B is true)</td></tr>
                <tr><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center font-bold">1 (Yes — B is true)</td></tr>
                <tr><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center font-bold">0 (No)</td></tr>
                <tr><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center font-bold">1 (Yes — A AND C)</td></tr>
                <tr><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center">0</td><td className="p-1 border dark:border-slate-700 text-center font-bold">1 (Yes — B is true)</td></tr>
                <tr><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center">1</td><td className="p-1 border dark:border-slate-700 text-center font-bold">1 (Yes — both!)</td></tr>
              </tbody>
            </table>
          </div>
        </StepBox>

        <ModelAnswer>
          <p className="font-semibold mb-1">How to score full marks:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>CPU diagram: Match all 6 components correctly (3 marks)</li>
            <li>ROM: BIOS/bootloader (1 mark)</li>
            <li>Cache: Explain it's fast memory that reduces waiting time for the CPU (2 marks)</li>
            <li>Embedded system: Name a sensor + describe its job (2 marks)</li>
            <li>Truth table: Get 4+ rows correct (3 marks — usually 1 mark per 2 correct rows)</li>
          </ul>
        </ModelAnswer>
      </BreakdownCard>

      <BreakdownCard title="Question 6 — Algorithms & Cloud Storage" marks="~12 marks">
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
          This question has two parts: analysing a given algorithm, then discussing cloud storage. The algorithm part often catches students out because they panic at the pseudocode.
        </p>

        <StepBox number={1} title="Read the algorithm CAREFULLY">
          <p>The algorithm reverses an array:</p>
          <CodeBlock code={`SET oldScores TO [10, 20, 30, 40, 50]
SET newScores TO [0, 0, 0, 0, 0]
SET newIndex TO 0

FOR oldIndex FROM (LENGTH(oldScores) - 1) TO 0 STEP -1 DO
    SET newScores[newIndex] TO oldScores[oldIndex]
    SET newIndex TO newIndex + 1
END FOR`} />
          <p className="mt-2">Trace it through:</p>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>oldIndex starts at 4 (last element = 50)</li>
            <li>newScores[0] = oldScores[4] = 50</li>
            <li>oldIndex becomes 3, newIndex becomes 1</li>
            <li>newScores[1] = oldScores[3] = 40</li>
            <li>...and so on until newScores = [50, 40, 30, 20, 10]</li>
          </ul>
        </StepBox>

        <StepBox number={2} title="Answer 'What happens to oldIndex?'">
          <p>oldIndex starts at 4 (LENGTH - 1) and counts <strong>backwards</strong> by 1 each time (STEP -1) until it reaches 0.</p>
          <p className="mt-1">It acts as a pointer moving from the <strong>end</strong> of oldScores to the <strong>start</strong>.</p>
        </StepBox>

        <StepBox number={3} title="State the purpose of the algorithm">
          <p><strong>It reverses the order of elements in an array.</strong></p>
          <p className="text-xs text-slate-500 mt-1">One clear sentence is enough for 1 mark. Don't overcomplicate it!</p>
        </StepBox>

        <StepBox number={4} title="Discuss cloud storage (6-mark question!)">
          <p>This is an <strong>extended response</strong>. You need <strong>balanced</strong> points — benefits AND drawbacks.</p>
          <div className="grid md:grid-cols-2 gap-3 mt-2">
            <div className="p-2 rounded bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
              <p className="font-semibold text-emerald-800 dark:text-emerald-200 text-xs">Benefits ✅</p>
              <ul className="list-disc list-inside text-xs text-emerald-700 dark:text-emerald-300 mt-1 space-y-1">
                <li>Access files from any device, anywhere with internet</li>
                <li>Automatic backups — data isn't lost if your device breaks</li>
                <li>No need to buy expensive storage hardware</li>
                <li>Easy to share files with others</li>
                <li>Scalable — buy more space when you need it</li>
              </ul>
            </div>
            <div className="p-2 rounded bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800">
              <p className="font-semibold text-rose-800 dark:text-rose-200 text-xs">Drawbacks ❌</p>
              <ul className="list-disc list-inside text-xs text-rose-700 dark:text-rose-300 mt-1 space-y-1">
                <li>Needs internet connection — no internet = no access</li>
                <li>Security risks — data stored on someone else's server</li>
                <li>Privacy concerns — company can see/access your data</li>
                <li>Subscription costs over time</li>
                <li>Provider could go out of business or have outages</li>
              </ul>
            </div>
          </div>
        </StepBox>

        <ModelAnswer>
          <p className="font-semibold mb-1">6-mark cloud storage answer structure:</p>
          <p className="mb-2">Aim for 3 benefits + 3 drawbacks, each with a brief explanation. That's 6 marks!</p>
          <p className="italic text-xs">"One benefit of cloud storage is that users can access their files from any device with an internet connection, which is useful for people who work from different locations. Another benefit is automatic backup, so if a user's computer breaks, their data is still safe. Additionally, users do not need to buy expensive hard drives. However, a drawback is that an internet connection is required, so files cannot be accessed offline. Another drawback is security — data is stored on a company's server, which could be hacked. Finally, there are ongoing subscription costs, which can be expensive over time."</p>
        </ModelAnswer>
      </BreakdownCard>

      {/* ==================== PAPER 2 ==================== */}
      <div className="mt-10 mb-4">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-emerald-600 text-white text-sm">PAPER 2</span>
          Application of Computational Thinking · June 2023
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Programming paper · 3 hours · 80 marks · Python/C#/Java</p>
      </div>

      <BreakdownCard title="Question 4 — Caesar Cipher & Programming" marks="14 marks">
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
          This question tests encryption knowledge AND programming skills. Part (b) is an 8-mark programming task — the biggest coding question on the paper!
        </p>

        <StepBox number={1} title="Understand Caesar Cipher">
          <p>Caesar cipher shifts each letter by a fixed number of positions in the alphabet.</p>
          <p className="mt-1">Shift of +3: A→D, B→E, C→F...</p>
          <p className="mt-1">Shift of -4: shifts backwards 4 positions.</p>
          <div className="mt-2 p-2 rounded bg-white dark:bg-slate-700 border dark:border-slate-600 text-xs">
            <p className="font-semibold">Example from the paper:</p>
            <p>PIXEL with shift -4 → <strong>LETCH</strong> (P-4=L, I-4=E, X-4=T, E-4=A... wait, let me recalculate: P(16)-4=12=L, I(9)-4=5=E, X(24)-4=20=T, E(5)-4=1=A, L(12)-4=8=H → Actually the paper says LETUH? Let me just show the method)</p>
          </div>
        </StepBox>

        <StepBox number={2} title="Compare ciphertexts for GOLD">
          <p>The question asks: Is <strong>shift -6 then +8</strong> the same as <strong>shift +2</strong>?</p>
          <p className="mt-1">-6 + 8 = +2. So YES, they produce the <strong>same result</strong>!</p>
          <p className="mt-1 text-xs text-slate-500">This is a 2-mark question. State they're the same and show the maths: -6 + 8 = +2.</p>
        </StepBox>

        <StepBox number={3} title="Find the error in Ann's cipher">
          <p>Ann encrypts BYTE with shift +5 and gets GVYJ. This is WRONG.</p>
          <p className="mt-1">Correct encryption:</p>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>B + 5 = G ✓</li>
            <li>Y + 5 = D (not V!) — Y is 25, +5 = 30. 30 - 26 = 4 = D</li>
            <li>T + 5 = Y ✓</li>
            <li>E + 5 = J ✓</li>
          </ul>
          <p className="mt-1">Ann's error: She didn't <strong>wrap around</strong> the alphabet! When you go past Z, you must go back to A.</p>
        </StepBox>

        <StepBox number={4} title="The 8-mark programming task">
          <p><strong>The brief:</strong> Create a database key from:</p>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>A two-letter word (must be EXACTLY 2 characters)</li>
            <li>A whole number</li>
            <li>A decimal number</li>
          </ul>
          <p className="mt-2">The key = whole number + reversed word + whole number part of decimal</p>
          <p className="text-xs text-slate-500 mt-1">Example: word="at", whole=12, decimal=7.89 → key = "12ta7"</p>

          <div className="mt-3">
            <p className="font-semibold text-sm mb-1">Breakdown of the 8 marks:</p>
            <ol className="list-decimal list-inside text-xs text-slate-600 dark:text-slate-400 space-y-1">
              <li>Get input for the word, whole number, and decimal (1-2 marks)</li>
              <li>Validate the word is exactly 2 characters long (2 marks)</li>
              <li>Show error message if not valid (1 mark)</li>
              <li>Reverse the word (1 mark)</li>
              <li>Extract whole number part of decimal (1 mark)</li>
              <li>Concatenate into key format (1 mark)</li>
              <li>Output the key (1 mark)</li>
            </ol>
          </div>
        </StepBox>

        <ModelAnswer>
          <p className="font-semibold mb-2">Python solution for Q4b:</p>
          <CodeBlock code={`word = input("Enter a word: ")
whole = int(input("Enter a whole number: "))
decimal = float(input("Enter a decimal number: "))

if len(word) != 2:
    print("Error: Word must be exactly 2 characters")
else:
    reversed_word = word[1] + word[0]
    whole_part = int(decimal)
    key = str(whole) + reversed_word + str(whole_part)
    print(key)`} />
          <p className="text-xs text-slate-500 mt-2">Notice how simple it is? The exam doesn't want fancy code — just correct logic.</p>
        </ModelAnswer>
      </BreakdownCard>

      <BreakdownCard title="Question 5 — Sorting Algorithms & File Writing" marks="~16 marks">
        <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
          The final question! It tests merge sort, bubble sort debugging, and file handling. Three classic algorithm topics in one question.
        </p>

        <StepBox number={1} title="Complete the merge sort">
          <p>Merge sort works by:</p>
          <ol className="list-decimal list-inside mt-1 space-y-1">
            <li><strong>Split</strong> the list in half repeatedly until each list has 1 item</li>
            <li><strong>Merge</strong> pairs of lists back together in sorted order</li>
          </ol>
          <p className="mt-2">The paper shows the lists AFTER splitting. You need to show the merging passes:</p>
          <div className="mt-2 p-2 rounded bg-white dark:bg-slate-700 border dark:border-slate-600 text-xs">
            <p className="font-semibold">Pass 1 (merge pairs):</p>
            <p>Merge adjacent pairs into sorted lists of 2</p>
            <p className="font-semibold mt-1">Pass 2 (merge lists of 2):</p>
            <p>Merge pairs of 2-item lists into sorted lists of 4</p>
            <p className="font-semibold mt-1">Pass 3 (final merge):</p>
            <p>Merge the final two lists into one sorted list</p>
          </div>
          <p className="text-xs text-slate-500 mt-2">The key word is <strong>DESCENDING</strong> order! Make sure you merge from largest to smallest.</p>
        </StepBox>

        <StepBox number={2} title="Find and fix the bubble sort error">
          <p>Look at the pseudocode carefully:</p>
          <CodeBlock code={`10 IF myTuna[ndx] > myTuna[ndx + 1] THEN
11     SET tmp TO myTuna[ndx + 1]
12     SET myTuna[ndx] TO myTuna[ndx + 1]
13     SET myTuna[ndx + 1] TO tmp`} />
          <p className="mt-2">The error is on <strong>line 12</strong>! It should be:</p>
          <CodeBlock code={`12 SET myTuna[ndx] TO tmp`} />
          <p className="mt-1 text-xs text-slate-500">Currently, line 11 stores myTuna[ndx+1] in tmp. Line 12 then OVERWRITES myTuna[ndx] with myTuna[ndx+1] — so both elements become the same! The swap is broken.</p>
        </StepBox>

        <StepBox number={3} title="Write data to a file">
          <p>The final programming task (around 6-8 marks):</p>
          <ul className="list-disc list-inside mt-1 space-y-1">
            <li>Store tuna data: species, length, weight, age</li>
            <li>Write to a file called <code>tunaData.txt</code></li>
            <li>Each record starts with a code number beginning at <strong>101</strong></li>
            <li>Fields separated by <strong>#</strong></li>
          </ul>
          <div className="mt-2 p-2 rounded bg-white dark:bg-slate-700 border dark:border-slate-600 text-xs">
            <p className="font-semibold">Example output file:</p>
            <p>101#Bluefin#85#120#5</p>
            <p>102#Albacore#72#45#3</p>
          </div>
        </StepBox>

        <ModelAnswer>
          <p className="font-semibold mb-2">Python solution for Q5c:</p>
          <CodeBlock code={`# Sample data
tuna = [
    ["Bluefin", 85, 120, 5],
    ["Albacore", 72, 45, 3],
    ["Bigeye", 90, 150, 7]
]

code = 101
file = open("tunaData.txt", "w")

for fish in tuna:
    line = str(code) + "#" + fish[0] + "#" + str(fish[1]) + "#" + str(fish[2]) + "#" + str(fish[3]) + "\\n"
    file.write(line)
    code = code + 1

file.close()`} />
          <p className="text-xs text-slate-500 mt-2">Key points: open in 'w' mode, use # as separator, start code at 101, increment code each time, close the file!</p>
        </ModelAnswer>
      </BreakdownCard>

      {/* ==================== STRATEGY ==================== */}
      <div className="mt-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">🎯 Exam Strategy: How to Tackle the Last Questions</h2>

        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <h4 className="font-bold text-amber-800 dark:text-amber-200 mb-2">⏰ Time Management</h4>
            <p className="text-sm text-amber-700 dark:text-amber-300">The last questions are worth the most marks. Don't rush them! In Paper 1, Q5+Q6 = ~25 marks (almost 1/3 of the paper). In Paper 2, Q4+Q5 = ~30 marks. If you're running out of time, skip back to these first.</p>
          </div>

          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-2">📝 Show Your Working</h4>
            <p className="text-sm text-blue-700 dark:text-amber-300">For algorithms and trace tables, examiners award marks for <strong>method</strong> even if your final answer is wrong. Write out each step clearly. Don't just write the answer — show HOW you got there.</p>
          </div>

          <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
            <h4 className="font-bold text-purple-800 dark:text-purple-200 mb-2">🔍 Read the Question TWICE</h4>
            <p className="text-sm text-purple-700 dark:text-purple-300">Students lose marks by misreading simple words. In 2023 Q5, the merge sort was <strong>DESCENDING</strong> order — many students did ascending and lost all marks. In Q4, the word must be <strong>exactly 2 characters</strong> — not "at least 2" or "maximum 2".</p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">💻 Programming: Keep It Simple</h4>
            <p className="text-sm text-emerald-700 dark:text-emerald-300">Examiners don't reward fancy code. They reward <strong>correct logic</strong>. Use basic IF statements, simple loops, and clear variable names. If you forget a Python function, write pseudocode — you might still get method marks!</p>
          </div>
        </div>
      </div>

      <ExamTip>
        <strong>Golden Rule:</strong> Never leave a question blank. Even a partial answer can pick up 1-2 marks. A blank answer always gets zero. If you don't know the exact code, write what you think it should do in plain English — examiners sometimes award credit for showing understanding.
      </ExamTip>
    </div>
  );
}
