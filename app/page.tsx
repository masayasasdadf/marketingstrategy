"use client";

import { useState } from "react";
import IdeaForm from "@/components/IdeaForm";
import MeetingTimeline from "@/components/MeetingTimeline";
import LoadingMeeting from "@/components/LoadingMeeting";
import { MeetingInput, MeetingResult } from "@/lib/meeting/types";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<MeetingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (input: MeetingInput) => {
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/meeting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "会議の実行中にエラーが発生しました。");
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "予期しないエラーが発生しました。");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
              <span className="text-white text-sm font-bold">A</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">
                Akatsuki AIマーケティング部
              </h1>
              <p className="text-xs text-gray-500">
                複数のAI専門家が反論・再反論を重ね、最終決議を出すマーケティング会議室
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {!result && !isLoading && (
          <div className="space-y-8">
            {/* Hero */}
            <div className="text-center space-y-4 py-8">
              <h2 className="text-3xl font-bold text-gray-900">
                AIが本気で議論する<br />マーケティング会議
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                戦略家・理論家・ブランド経営者の3名のAI専門家が18回の発言を経て相互反論。
                議長AIが最終的に採用戦略・ターゲット・コンセプト・30日実行計画・KPIまで決議します。
              </p>

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {[
                  { icon: "⚔️", name: "戦略家A", desc: "勝ち筋・インサイト" },
                  { icon: "📊", name: "理論家B", desc: "STP・4P・市場分析" },
                  { icon: "🏨", name: "ブランド経営者C", desc: "体験設計・ブランド" },
                  { icon: "🎯", name: "議長", desc: "最終決議" },
                ].map((p) => (
                  <div key={p.name} className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm">
                    <span>{p.icon}</span>
                    <div>
                      <div className="font-semibold text-gray-800">{p.name}</div>
                      <div className="text-xs text-gray-500">{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
                <strong>エラーが発生しました：</strong> {error}
              </div>
            )}

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-6">アイデアを入力する</h3>
              <IdeaForm onSubmit={handleSubmit} isLoading={isLoading} />
            </div>
          </div>
        )}

        {isLoading && <LoadingMeeting />}

        {result && !isLoading && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-gray-900">会議結果</h2>
                <p className="text-sm text-gray-500">{result.messages.length}件の発言 · 全ラウンド完了</p>
              </div>
              <button
                onClick={handleReset}
                className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                新しい会議を始める
              </button>
            </div>

            <MeetingTimeline messages={result.messages} finalDecision={result.finalDecision} />

            <div className="text-center pt-8 border-t border-gray-200">
              <button
                onClick={handleReset}
                className="bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                新しい会議を始める
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-200 mt-16 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-xs text-gray-400">
          Akatsuki AIマーケティング部 — AI会議の結果は参考情報です。最終的な判断は人間が行ってください。
        </div>
      </footer>
    </div>
  );
}
