"use client";

import { StockAnalysis } from "@/lib/stock/types";

const verdictStyles = {
  green: {
    bg: "bg-green-50",
    border: "border-green-300",
    text: "text-green-800",
    badge: "bg-green-600",
    icon: "📈",
    bar: "bg-green-500",
  },
  yellow: {
    bg: "bg-yellow-50",
    border: "border-yellow-300",
    text: "text-yellow-800",
    badge: "bg-yellow-500",
    icon: "⏸️",
    bar: "bg-yellow-400",
  },
  red: {
    bg: "bg-red-50",
    border: "border-red-300",
    text: "text-red-800",
    badge: "bg-red-600",
    icon: "📉",
    bar: "bg-red-500",
  },
};

const riskColors: Record<string, string> = {
  "低リスク": "text-green-700 bg-green-100",
  "中リスク": "text-yellow-700 bg-yellow-100",
  "高リスク": "text-red-700 bg-red-100",
};

interface Props {
  analysis: StockAnalysis;
}

export default function VerdictCard({ analysis }: Props) {
  const style = verdictStyles[analysis.verdictColor];

  return (
    <div className={`rounded-2xl border-2 p-6 ${style.bg} ${style.border}`}>
      {/* Main verdict */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{style.icon}</span>
          <div>
            <div className="text-xs font-medium text-gray-500 mb-1">AI判定</div>
            <div className={`text-3xl font-black ${style.text}`}>{analysis.verdict}</div>
          </div>
        </div>
        <div className="text-right">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${style.badge}`}>
            {analysis.confidence}%の確信度
          </span>
          <div className="mt-2">
            <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${riskColors[analysis.riskLevel] ?? "text-gray-600 bg-gray-100"}`}>
              {analysis.riskLevel}
            </span>
          </div>
        </div>
      </div>

      {/* Confidence bar */}
      <div className="h-2 bg-white rounded-full overflow-hidden mb-4">
        <div
          className={`h-full rounded-full transition-all ${style.bar}`}
          style={{ width: `${analysis.confidence}%` }}
        />
      </div>

      {/* Summary */}
      <p className={`text-sm leading-relaxed ${style.text} mb-4`}>{analysis.summary}</p>

      {/* Reasons */}
      <div className="space-y-2 mb-4">
        {analysis.reasons.map((r, i) => (
          <div key={i} className="flex items-start gap-2 bg-white bg-opacity-60 rounded-lg px-3 py-2">
            <span className={`text-xs font-bold mt-0.5 ${style.text}`}>0{i + 1}</span>
            <p className="text-xs text-gray-700 leading-relaxed">{r}</p>
          </div>
        ))}
      </div>

      {/* Advice */}
      <div className="bg-white bg-opacity-70 rounded-xl p-4 mb-3">
        <div className="flex items-start gap-2">
          <span className="text-lg">💡</span>
          <div>
            <div className="text-xs font-bold text-gray-600 mb-1">初心者へのアドバイス</div>
            <p className="text-sm text-gray-800 font-medium">{analysis.advice}</p>
          </div>
        </div>
      </div>

      {/* Warnings */}
      {analysis.warnings.length > 0 && (
        <div className="bg-white bg-opacity-50 rounded-xl p-3">
          <div className="flex items-start gap-2">
            <span className="text-base">⚠️</span>
            <div>
              <div className="text-xs font-bold text-gray-500 mb-1">注意事項</div>
              <ul className="space-y-1">
                {analysis.warnings.map((w, i) => (
                  <li key={i} className="text-xs text-gray-600">{w}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
