"use client";

import React, { useState } from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "Which validation type checks if data is in a valid range (e.g., 0-100)?",
    options: ["Type check", "Range check", "Format check", "Presence check"],
    correct: 1,
    explanation: "Range check ensures data falls within acceptable minimum and maximum values.",
  },
  {
    question: "What is the difference between validation and verification?",
    options: ["They are the same", "Validation checks data is reasonable, verification checks data is correctly entered", "Verification checks range, validation checks type", "Validation is only for numbers"],
    correct: 1,
    explanation: "Validation checks data is sensible/reasonable. Verification checks it was entered correctly (e.g., double entry).",
  },
];

export default function ValidationPage() {
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const emailValid = email.includes("@") && email.includes(".");
  const ageNum = parseInt(age);
  const ageValid = !isNaN(ageNum) && ageNum >= 0 && ageNum <= 120;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">✅ Validation & Verification</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">Making sure data is correct, complete, and sensible.</p>

      <TopicSection title="Validation vs Verification">
        <div className="grid md:grid-cols-2 gap-4 my-4">
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">✅ Validation</h4>
            <p className="text-sm text-emerald-700 dark:text-emerald-300">Checks data is <strong>sensible and reasonable</strong>. Does it make sense?</p>
            <ul className="list-disc list-inside text-xs text-emerald-700 dark:text-emerald-300 mt-2">
              <li>Age = 200? No — reject!</li>
              <li>Email without @? No — reject!</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-2">🔍 Verification</h4>
            <p className="text-sm text-blue-700 dark:text-blue-300">Checks data is <strong>correctly entered/transferred</strong>. Was it typed right?</p>
            <ul className="list-disc list-inside text-xs text-blue-700 dark:text-blue-300 mt-2">
              <li>Type password twice — do they match?</li>
              <li>Double-enter email address</li>
            </ul>
          </div>
        </div>
      </TopicSection>

      <TopicSection title="Types of Validation">
        <div className="space-y-3">
          {[
            { name: "Presence check", desc: "Field cannot be empty", example: `if name == "":
    print("Name is required")` },
            { name: "Type check", desc: "Data must be correct type", example: `try:
    age = int(input("Age: "))
except:
    print("Must be a number!")` },
            { name: "Range check", desc: "Data within min/max", example: `if score < 0 or score > 100:
    print("Score must be 0-100")` },
            { name: "Length check", desc: "String within length limits", example: `if len(password) < 8:
    print("Password too short")` },
            { name: "Format check", desc: "Matches expected pattern", example: `if "@" not in email:
    print("Invalid email format")` },
            { name: "Lookup check", desc: "Value exists in allowed list", example: `valid = ["A", "B", "C"]
if grade not in valid:
    print("Invalid grade")` },
          ].map((v) => (
            <div key={v.name} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <h5 className="font-semibold text-slate-800 dark:text-slate-200">{v.name}</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{v.desc}</p>
              <CodeBlock code={v.example} />
            </div>
          ))}
        </div>
      </TopicSection>

      <TopicSection title="Interactive Validation Demo">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Email (Format check: must contain @ and .)</label>
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@school.com" className="w-full mt-1 px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-600 text-sm" />
            <span className={`text-xs ${emailValid ? "text-emerald-600" : "text-red-500"}`}>{emailValid ? "✅ Valid format" : email ? "❌ Must contain @ and ." : "Enter an email"}</span>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Age (Range check: 0-120)</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="16" className="w-full mt-1 px-3 py-2 rounded-lg border dark:bg-slate-900 dark:border-slate-600 text-sm" />
            <span className={`text-xs ${ageValid ? "text-emerald-600" : age ? "text-red-500" : "text-slate-400"}`}>{ageValid ? "✅ Valid age" : age ? "❌ Must be 0-120" : "Enter an age"}</span>
          </div>
        </div>
      </TopicSection>

      <TopicSection title="Complete Validation Example">
        <CodeBlock title="Validate exam score input"
          code={`def get_valid_score():
    valid = False
    while not valid:
        try:
            score = int(input("Enter exam score (0-100): "))
            if score < 0 or score > 100:
                print("Error: Score must be between 0 and 100")
            else:
                valid = True
        except ValueError:
            print("Error: Please enter a whole number")
    return score

mark = get_valid_score()
print(f"Valid score: {mark}")`} />
        <InfoBox>
          This combines <strong>type check</strong> (try/except for integer), <strong>range check</strong> (0-100), and <strong>presence check</strong> (must enter something).
        </InfoBox>
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Give two validation checks suitable for a "date of birth" field.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-300 mt-2">
                <li>Type check — ensure it's a valid date format</li>
                <li>Range check — ensure it's not in the future, and person isn't too old</li>
                <li>Format check — ensure DD/MM/YYYY format</li>
              </ul>
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. A bank asks customers to enter their PIN twice. What is this called, and what problem does it solve?</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">This is <strong>verification</strong> (specifically double entry). It solves transcription errors — catching typos when entering the PIN.</p>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
