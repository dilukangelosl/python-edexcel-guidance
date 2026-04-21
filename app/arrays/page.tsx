"use client";

import React, { useState, useEffect } from "react";
import { CodeBlock, QuizCard, ExamTip, WarningBox, InfoBox, TopicSection } from "../components/shared";

/* ─────────────── 1D Array Visualiser ─────────────── */
function ShelfDemo() {
  const [books, setBooks] = useState(["Python", "Java", "C++", "HTML", "CSS"]);
  const [idx, setIdx] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      <div className="flex gap-2 flex-wrap">
        {books.map((b, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all
              ${idx === i ? "bg-blue-600 text-white border-blue-600 scale-105" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300"}`}
          >
            <div className="text-xs text-slate-400">[{i}]</div>
            {b}
          </button>
        ))}
      </div>
      {idx !== null && (
        <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-sm text-blue-700 dark:text-blue-300">
          📚 books[{idx}] = <strong>"{books[idx]}"</strong>
        </div>
      )}
      <CodeBlock code={`books = ["Python", "Java", "C++", "HTML", "CSS"]
print(books[0])   # Python
print(books[3])   # HTML
books[1] = "JS"   # Replace Java with JS`} />
    </div>
  );
}

/* ─────────────── 2D Array (Cinema Grid) ─────────────── */
function CinemaGrid() {
  const rows = 4;
  const cols = 5;
  const [hovered, setHovered] = useState<{ r: number; c: number } | null>(null);

  return (
    <div className="space-y-3">
      <div className="inline-block">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex gap-1 mb-1">
            {Array.from({ length: cols }).map((_, c) => {
              const isHover = hovered?.r === r && hovered?.c === c;
              return (
                <button
                  key={c}
                  onMouseEnter={() => setHovered({ r, c })}
                  onMouseLeave={() => setHovered(null)}
                  className={`w-10 h-10 rounded-md text-xs font-bold flex items-center justify-center border transition-all
                    ${isHover ? "bg-emerald-500 text-white border-emerald-500 scale-110" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-500"}`}
                >
                  {isHover ? `${r},${c}` : ""}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {hovered && (
        <div className="text-sm text-emerald-700 dark:text-emerald-300">
          seats[{hovered.r}][{hovered.c}] — Row {hovered.r + 1}, Seat {hovered.c + 1}
        </div>
      )}
      <CodeBlock code={`seats = [[0,0,0,0,0],
       [0,0,0,0,0],
       [0,0,0,0,0],
       [0,0,0,0,0]]

seats[2][3] = 1   # Book row 3, seat 4
print(seats[2][3])  # 1`} />
    </div>
  );
}

/* ─────────────── Bubble Sort Visualiser ─────────────── */
function BubbleSortDemo() {
  const [arr, setArr] = useState([64, 34, 25, 12, 22, 11, 90]);
  const [step, setStep] = useState(0);
  const [swapping, setSwapping] = useState<number | null>(null);
  const [sorted, setSorted] = useState(false);

  const reset = () => {
    setArr([64, 34, 25, 12, 22, 11, 90]);
    setStep(0);
    setSwapping(null);
    setSorted(false);
  };

  const nextStep = () => {
    if (sorted) return;
    const n = arr.length;
    let a = [...arr];
    let didSwap = false;

    for (let i = 0; i < n - 1; i++) {
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        setSwapping(i);
        didSwap = true;
        break;
      }
    }

    if (!didSwap) {
      setSorted(true);
      setSwapping(null);
    } else {
      setArr(a);
      setStep((s) => s + 1);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2 flex-wrap">
        {arr.map((v, i) => (
          <div
            key={i}
            className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-sm border transition-all
              ${swapping === i || swapping === i - 1 ? "bg-amber-400 text-white border-amber-500 scale-110" : ""}
              ${sorted ? "bg-emerald-500 text-white border-emerald-600" : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200"}`}
          >
            {v}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={nextStep} disabled={sorted} className="px-3 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-medium disabled:opacity-50">Next Swap</button>
        <button onClick={reset} className="px-3 py-1.5 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium">Reset</button>
      </div>
      <div className="text-sm text-slate-500">Steps: {step} {sorted ? "✅ Sorted!" : ""}</div>

      <WarningBox>
        In real Python, <code>arr.sort()</code> works. But in IGCSE exams, you <strong>MUST</strong> write Bubble Sort manually. Using <code>.sort()</code> scores <strong>zero marks</strong> on algorithm questions.
      </WarningBox>

      <CodeBlock title="Bubble Sort (exam pseudocode)"
        code={`FOR i = 0 TO 5
    FOR j = 0 TO 5 - i
        IF arr[j] > arr[j+1] THEN
            temp = arr[j]
            arr[j] = arr[j+1]
            arr[j+1] = temp
        END IF
    NEXT j
NEXT i`} />
    </div>
  );
}

/* ─────────────── Linear Search Visualiser ─────────────── */
function LinearSearchDemo() {
  const names = ["Alex", "Ben", "Charlie", "Diana", "Ella", "Fahad", "Grace"];
  const [query, setQuery] = useState("Diana");
  const [checking, setChecking] = useState<number | null>(null);
  const [found, setFound] = useState<number | null>(null);
  const [searching, setSearching] = useState(false);

  const search = async () => {
    setSearching(true);
    setFound(null);
    for (let i = 0; i < names.length; i++) {
      setChecking(i);
      await new Promise((r) => setTimeout(r, 400));
      if (names[i].toLowerCase() === query.toLowerCase()) {
        setFound(i);
        setChecking(null);
        setSearching(false);
        return;
      }
    }
    setChecking(null);
    setSearching(false);
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-600 text-sm"
          placeholder="Search name..."
        />
        <button onClick={search} disabled={searching} className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium disabled:opacity-50">
          {searching ? "Searching..." : "Search"}
        </button>
      </div>
      <div className="flex gap-2 flex-wrap">
        {names.map((n, i) => (
          <div
            key={i}
            className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all
              ${found === i ? "bg-emerald-500 text-white border-emerald-600 scale-110" : ""}
              ${checking === i && found !== i ? "bg-amber-400 text-white border-amber-500" : ""}
              ${found !== i && checking !== i ? "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300" : ""}`}
          >
            [{i}] {n}
          </div>
        ))}
      </div>
      {found !== null && <div className="text-sm text-emerald-600 dark:text-emerald-400">✅ Found "{query}" at index {found}</div>}
      {found === null && !searching && checking === null && query && <div className="text-sm text-red-500">❌ "{query}" not found</div>}

      <WarningBox>
        In real Python, <code>"Diana" in names</code> works. But in IGCSE exams, you <strong>MUST</strong> write a loop to check each element manually. Using <code>in</code> scores <strong>zero marks</strong> on algorithm questions.
      </WarningBox>

      <CodeBlock title="Linear Search (exam pseudocode)"
        code={`found = False
i = 0
REPEAT
    IF names[i] == target THEN
        found = True
    ELSE
        i = i + 1
    END IF
UNTIL found == True OR i == 7

IF found == True THEN
    OUTPUT "Found at position", i
ELSE
    OUTPUT "Not found"
END IF`} />
    </div>
  );
}

/* ─────────────── Main Page ─────────────── */
const quizzes = [
  {
    question: "What is the index of the FIRST element in an array?",
    options: ["0", "1", "Depends on the language", "-1"],
    correct: 0,
    explanation: "Python arrays (lists) are zero-indexed. The first element is always at index 0.",
  },
  {
    question: "How many elements are in a 3×4 2D array?",
    options: ["7", "12", "3", "4"],
    correct: 1,
    explanation: "3 rows × 4 columns = 12 elements total.",
  },
  {
    question: "What is the time complexity of Bubble Sort in the worst case?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    correct: 1,
    explanation: "Bubble Sort compares each element with every other element, giving O(n²) complexity.",
  },
];

export default function ArraysPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">📚 Arrays</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">1D and 2D arrays, bubble sort, and linear search — with interactive visuals.</p>

      <TopicSection title="What is an Array?">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          An <strong>array</strong> is like a bookshelf with numbered slots. Each slot holds one item, and you can find any item instantly if you know its number (index).
        </p>
        <InfoBox>
          Arrays let you store many values under ONE variable name. Instead of <code>score1, score2, score3...</code>, you use <code>scores[0], scores[1], scores[2]...</code>
        </InfoBox>
      </TopicSection>

      <TopicSection title="1D Arrays — The Bookshelf">
        <ShelfDemo />
      </TopicSection>

      <TopicSection title="2D Arrays — The Cinema">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          A 2D array is like a cinema with rows and seats. You need <strong>two indices</strong>: one for the row, one for the seat.
        </p>
        <CinemaGrid />
      </TopicSection>

      <TopicSection title="Bubble Sort">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Bubble Sort repeatedly steps through the array, compares adjacent elements, and swaps them if they're in the wrong order. Like bubbles rising to the top!
        </p>
        <BubbleSortDemo />
      </TopicSection>

      <TopicSection title="Linear Search">
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
          Linear Search checks each element one by one until it finds the target. Simple but slow for large arrays.
        </p>
        <LinearSearchDemo />
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Write pseudocode to find the largest value in an array of 50 numbers.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <CodeBlock code={`largest = numbers[0]
FOR i = 1 TO 49
    IF numbers[i] > largest THEN
        largest = numbers[i]
    END IF
NEXT i
OUTPUT largest`} />
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Give one advantage and one disadvantage of using a 2D array instead of multiple 1D arrays.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-300 mt-2">
                <li><strong>Advantage:</strong> Data is logically grouped (e.g., rows and columns), making it easier to understand and process.</li>
                <li><strong>Disadvantage:</strong> More complex to navigate — you need two indices instead of one.</li>
              </ul>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
