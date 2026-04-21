"use client";

import React from "react";
import { CodeBlock, QuizCard, ExamTip, InfoBox, TopicSection } from "../components/shared";

const quizzes = [
  {
    question: "What is the main difference between a LAN and a WAN?",
    options: ["LAN is faster", "LAN covers a small area, WAN covers a large area", "LAN uses wireless only", "WAN is cheaper"],
    correct: 1,
    explanation: "LAN = Local Area Network (home, school, office). WAN = Wide Area Network (covers cities/countries, like the internet).",
  },
  {
    question: "Which topology has every device connected to every other device?",
    options: ["Star", "Bus", "Mesh", "Ring"],
    correct: 2,
    explanation: "In a mesh topology, every device has a direct connection to every other device. Most reliable but expensive.",
  },
  {
    question: "What does a router do?",
    options: ["Connects devices in the same room", "Connects different networks together", "Boosts WiFi signal", "Blocks all internet traffic"],
    correct: 1,
    explanation: "A router forwards data packets between different networks (e.g., your home network and the internet).",
  },
];

export default function NetworksPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-extrabold mb-2">🌐 Networks & Security</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">LANs, WANs, topologies, protocols, and keeping data safe.</p>

      <TopicSection title="LAN vs WAN">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200 mb-2">🟢 LAN (Local Area Network)</h4>
            <ul className="list-disc list-inside text-sm text-emerald-700 dark:text-emerald-300 space-y-1">
              <li>Covers small area (home, school, office)</li>
              <li>Owned by one organisation</li>
              <li>High speed, low latency</li>
              <li>Example: School computer room</li>
            </ul>
          </div>
          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h4 className="font-bold text-blue-800 dark:text-blue-200 mb-2">🔵 WAN (Wide Area Network)</h4>
            <ul className="list-disc list-inside text-sm text-blue-700 dark:text-blue-300 space-y-1">
              <li>Covers large area (city, country, world)</li>
              <li>Often uses rented lines or ISP</li>
              <li>Slower than LAN, more expensive</li>
              <li>Example: The Internet</li>
            </ul>
          </div>
        </div>
      </TopicSection>

      <TopicSection title="Network Topologies">
        <div className="space-y-3">
          {[
            { name: "Star", desc: "All devices connect to a central hub/switch. Easy to add devices, but if the hub fails, the whole network goes down.", pros: "Easy to manage, fault isolation", cons: "Hub is a single point of failure" },
            { name: "Bus", desc: "All devices connect to one long cable. Cheap but outdated.", pros: "Cheap, easy to set up", cons: "Cable break stops whole network, collisions" },
            { name: "Ring", desc: "Devices connected in a circle. Data travels around the ring.", pros: "Equal access for all", cons: "One break stops the ring" },
            { name: "Mesh", desc: "Every device connected to every other. Used where reliability is critical.", pros: "Very reliable, no single point of failure", cons: "Expensive, complex wiring" },
          ].map((t) => (
            <div key={t.name} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <h4 className="font-bold text-slate-800 dark:text-slate-200">{t.name}</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{t.desc}</p>
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-1 rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300">✓ {t.pros}</span>
                <span className="px-2 py-1 rounded bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300">✗ {t.cons}</span>
              </div>
            </div>
          ))}
        </div>
      </TopicSection>

      <TopicSection title="Network Hardware">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { name: "Router", desc: "Connects different networks and forwards data packets" },
            { name: "Switch", desc: "Connects devices within a LAN using MAC addresses" },
            { name: "Hub", desc: "Broadcasts data to ALL connected devices (less efficient)" },
            { name: "Modem", desc: "Converts digital signals to analog for telephone lines" },
            { name: "NIC", desc: "Network Interface Card — lets a device connect to a network" },
            { name: "Access Point", desc: "Allows wireless devices to connect to a wired network" },
          ].map((h) => (
            <div key={h.name} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
              <div className="font-bold text-slate-800 dark:text-slate-200">{h.name}</div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">{h.desc}</div>
            </div>
          ))}
        </div>
      </TopicSection>

      <TopicSection title="Network Protocols">
        <div className="space-y-3">
          {[
            { name: "TCP/IP", desc: "The foundation of the internet. TCP breaks data into packets; IP addresses and routes them." },
            { name: "HTTP / HTTPS", desc: "Used for web pages. HTTPS is the secure version (encrypted)." },
            { name: "FTP", desc: "File Transfer Protocol — for uploading/downloading files." },
            { name: "Email Protocols", desc: "SMTP (sending), POP3/IMAP (receiving emails)." },
          ].map((p) => (
            <div key={p.name} className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
              <div className="font-bold text-blue-800 dark:text-blue-200">{p.name}</div>
              <div className="text-sm text-blue-700 dark:text-blue-300 mt-1">{p.desc}</div>
            </div>
          ))}
        </div>
      </TopicSection>

      <TopicSection title="Network Security">
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800">
            <h4 className="font-bold text-rose-800 dark:text-rose-200">Threats</h4>
            <ul className="list-disc list-inside text-sm text-rose-700 dark:text-rose-300 space-y-1">
              <li><strong>Malware</strong> — viruses, worms, trojans that harm your system</li>
              <li><strong>Phishing</strong> — fake emails/websites to steal passwords</li>
              <li><strong>Hacking</strong> — unauthorised access to systems</li>
              <li><strong>Denial of Service (DoS)</strong> — flooding a server to make it crash</li>
            </ul>
          </div>
          <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800">
            <h4 className="font-bold text-emerald-800 dark:text-emerald-200">Protection</h4>
            <ul className="list-disc list-inside text-sm text-emerald-700 dark:text-emerald-300 space-y-1">
              <li><strong>Firewall</strong> — blocks unauthorised access</li>
              <li><strong>Antivirus</strong> — detects and removes malware</li>
              <li><strong>Encryption</strong> — scrambles data so only authorised users can read it</li>
              <li><strong>Strong passwords</strong> + two-factor authentication</li>
              <li><strong>Regular backups</strong> — so data can be restored if lost</li>
            </ul>
          </div>
        </div>
      </TopicSection>

      <TopicSection title="🎯 Quick Quiz">
        <QuizCard questions={quizzes} />
      </TopicSection>

      <TopicSection title="📝 Past Paper Style Questions">
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q1. Give one advantage and one disadvantage of a star topology.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <ul className="list-disc list-inside text-sm text-amber-700 dark:text-amber-300 mt-2">
                <li><strong>Advantage:</strong> Easy to add new devices; if one device fails, others still work</li>
                <li><strong>Disadvantage:</strong> If the central hub fails, the entire network stops</li>
              </ul>
            </details>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
            <p className="text-sm text-amber-800 dark:text-amber-200 font-semibold mb-2">Q2. Explain what a firewall does.</p>
            <details className="mt-3">
              <summary className="cursor-pointer text-sm font-semibold text-amber-800 dark:text-amber-300">Show Answer</summary>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">A firewall monitors and controls incoming and outgoing network traffic based on security rules. It blocks unauthorised access while allowing legitimate communication.</p>
            </details>
          </div>
        </div>
      </TopicSection>
    </div>
  );
}
