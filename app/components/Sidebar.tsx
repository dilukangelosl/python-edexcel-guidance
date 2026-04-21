"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  {
    title: "Programming",
    items: [
      { href: "/", label: "Home", emoji: "🏠" },
      { href: "/variables", label: "Variables & Types", emoji: "📦" },
      { href: "/operators", label: "Operators", emoji: "➕" },
      { href: "/selection", label: "Selection (IF/CASE)", emoji: "🔀" },
      { href: "/iteration", label: "Iteration (Loops)", emoji: "🔄" },
      { href: "/arrays", label: "Arrays", emoji: "📚" },
      { href: "/functions", label: "Functions & Procedures", emoji: "⚙️" },
      { href: "/strings", label: "String Manipulation", emoji: "🔤" },
      { href: "/file-handling", label: "File Handling", emoji: "📁" },
      { href: "/validation", label: "Validation & Testing", emoji: "✅" },
    ],
  },
  {
    title: "Theory",
    items: [
      { href: "/binary", label: "Binary & Hex", emoji: "0️⃣" },
      { href: "/logic-gates", label: "Logic Gates", emoji: "🚪" },
      { href: "/computer-systems", label: "Computer Systems", emoji: "🖥️" },
      { href: "/networks", label: "Networks & Security", emoji: "🌐" },
      { href: "/sql", label: "SQL & Databases", emoji: "🗄️" },
    ],
  },
  {
    title: "Exam Prep",
    items: [
      { href: "/exam-practice", label: "Exam Practice", emoji: "📝" },
      { href: "/passpaper-guidance", label: "Passpaper Guidance", emoji: "📋" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-3 left-3 z-[60] md:hidden p-2 rounded-lg bg-blue-600 text-white shadow-lg"
      >
        {mobileOpen ? "✕" : "☰"}
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[55] md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-screen bg-slate-900 text-slate-200 z-[56]
          border-r border-slate-700 flex flex-col transition-all duration-300
          ${collapsed ? "w-16" : "w-64"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-slate-700">
          {!collapsed && (
            <Link href="/" className="font-bold text-white text-sm leading-tight">
              🐍 IGCSE<br />Computer Science
            </Link>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:block p-1 rounded hover:bg-slate-700 text-slate-400"
          >
            {collapsed ? "→" : "←"}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          {sections.map((section) => (
            <div key={section.title} className="mb-4">
              {!collapsed && (
                <h3 className="px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {section.title}
                </h3>
              )}
              <ul>
                {section.items.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`
                          flex items-center gap-3 px-4 py-2 text-sm transition-colors
                          ${active
                            ? "bg-blue-600 text-white"
                            : "text-slate-300 hover:bg-slate-800 hover:text-white"}
                        `}
                        title={collapsed ? item.label : undefined}
                      >
                        <span className="text-lg shrink-0">{item.emoji}</span>
                        {!collapsed && <span>{item.label}</span>}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {!collapsed && (
          <div className="px-4 py-3 border-t border-slate-700 text-[10px] text-slate-500">
            Edexcel 4CP0 · Story-Driven Revision
            <br />By Diluk Angelo
          </div>
        )}
      </aside>
    </>
  );
}
