"use client";

import { useState } from "react";

type Props = {
  content: string;
};

function formatContent(content: string): React.ReactNode[] {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    if (line.startsWith("### ")) {
      elements.push(
        <h4 key={key++} className="text-sm font-bold text-gray-900 mt-5 mb-2 border-b border-gray-300 pb-1">
          {line.replace(/^###\s+/, "")}
        </h4>
      );
    } else if (line.startsWith("## ")) {
      elements.push(
        <h3 key={key++} className="text-base font-bold text-gray-900 mt-5 mb-2">
          {line.replace(/^##\s+/, "")}
        </h3>
      );
    } else if (line.startsWith("# ")) {
      elements.push(
        <h2 key={key++} className="text-xl font-bold text-gray-900 mt-4 mb-3">
          {line.replace(/^#\s+/, "")}
        </h2>
      );
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      elements.push(
        <li key={key++} className="text-sm text-gray-800 ml-5 list-disc leading-relaxed">
          {line.replace(/^[-*]\s+/, "")}
        </li>
      );
    } else if (line.match(/^\d+\.\s/)) {
      elements.push(
        <li key={key++} className="text-sm text-gray-800 ml-5 list-decimal leading-relaxed">
          {line.replace(/^\d+\.\s+/, "")}
        </li>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={key++} className="h-2" />);
    } else {
      const formatted = line
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>");
      elements.push(
        <p
          key={key++}
          className="text-sm text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: formatted }}
        />
      );
    }
  }

  return elements;
}

export default function FinalDecision({ content }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-900 text-white rounded-xl p-6 shadow-xl">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🎯</span>
          <div>
            <h2 className="text-xl font-bold">最終決議</h2>
            <p className="text-gray-400 text-xs">Round 4 — 議長による最終意思決定</p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors"
        >
          {copied ? "✓ コピー済み" : "📋 コピー"}
        </button>
      </div>

      <div className="bg-gray-800 rounded-lg p-5 space-y-1">
        {formatContent(content)}
      </div>
    </div>
  );
}
