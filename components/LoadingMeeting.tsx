"use client";

import { useEffect, useState } from "react";

const steps = [
  "議長が論点を整理しています...",
  "戦略家Aが市場を分析しています...",
  "理論家Bが理論的フレームを構築しています...",
  "ブランド経営者Cが体験設計を検討しています...",
  "各専門家が初回反論を行っています...",
  "再反論が始まりました...",
  "議長が中間整理をしています...",
  "最終反論が行われています...",
  "各専門家が最終提案をまとめています...",
  "議長が最終決議を起草しています...",
];

export default function LoadingMeeting() {
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % steps.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-8">
      <div className="relative">
        <div className="w-20 h-20 border-4 border-gray-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-20 h-20 border-4 border-gray-900 rounded-full border-t-transparent animate-spin"></div>
      </div>

      <div className="text-center space-y-3">
        <h3 className="text-xl font-bold text-gray-900">会議中です</h3>
        <p className="text-gray-600 text-sm max-w-sm text-center min-h-[24px] transition-all duration-500">
          {steps[stepIndex]}
        </p>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 max-w-md w-full">
        <p className="text-xs text-gray-500 text-center leading-relaxed">
          AI専門家が18回の発言を経て議論を深めています。<br />
          完了まで数分かかる場合があります。
        </p>
      </div>

      <div className="flex space-x-2">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.2}s` }}
          ></div>
        ))}
      </div>
    </div>
  );
}
