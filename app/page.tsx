"use client";

import { useState } from "react";
import VerdictCard from "@/components/stock/VerdictCard";
import StockMetrics from "@/components/stock/StockMetrics";
import { StockResult } from "@/lib/stock/types";

const EXAMPLES = ["Apple", "Tesla", "トヨタ", "NVIDIA", "7203.T"];

export default function Home() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<StockResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (q = query) => {
    if (!q.trim()) return;
    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/stock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "エラーが発生しました。");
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
    setQuery("");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-sm font-bold">株</span>
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">AI株判定くん</div>
              <div className="text-xs text-gray-400 hidden sm:block">初心者向け株式投資判断ツール</div>
            </div>
          </div>
          {result && (
            <button
              onClick={handleReset}
              className="text-xs border border-gray-300 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50"
            >
              別の銘柄を調べる
            </button>
          )}
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6">
        {/* Search */}
        {!result && !isLoading && (
          <div className="space-y-6">
            {/* Hero */}
            <div className="text-center pt-4 pb-2">
              <div className="text-5xl mb-3">🤖📊</div>
              <h1 className="text-2xl font-black text-gray-900 mb-2">
                この株、買っていい？
              </h1>
              <p className="text-sm text-gray-500 leading-relaxed max-w-sm mx-auto">
                銘柄名かティッカーを入力するだけ。<br />
                AIがテクニカル＋ファンダメンタルを分析して<br />
                <strong className="text-gray-700">「買い・様子見・売り」</strong>を判定します。
              </p>
            </div>

            {/* Search box */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                銘柄名またはティッカーシンボル
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                  placeholder="例: Apple、AAPL、トヨタ、7203.T"
                  className="flex-1 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                  disabled={isLoading}
                />
                <button
                  onClick={() => handleSubmit()}
                  disabled={isLoading || !query.trim()}
                  className="bg-gray-900 text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-gray-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  分析
                </button>
              </div>

              <div className="mt-3">
                <div className="text-xs text-gray-400 mb-2">よく使われる銘柄：</div>
                <div className="flex flex-wrap gap-2">
                  {EXAMPLES.map((ex) => (
                    <button
                      key={ex}
                      onClick={() => { setQuery(ex); handleSubmit(ex); }}
                      className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
                <strong>エラー：</strong> {error}
              </div>
            )}

            {/* How it works */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h2 className="text-sm font-bold text-gray-700 mb-3">📖 どうやって判定してるの？</h2>
              <div className="space-y-2">
                {[
                  { icon: "📡", title: "リアルタイムデータ取得", desc: "Yahoo Financeから最新の株価・出来高・指標を取得" },
                  { icon: "📐", title: "テクニカル分析", desc: "RSI・移動平均・52週レンジなどで相場の勢いを判断" },
                  { icon: "🤖", title: "AI総合判定", desc: "テクニカル＋ファンダメンタルを組み合わせてAIが日本語で解説" },
                ].map((step) => (
                  <div key={step.title} className="flex items-start gap-3">
                    <span className="text-xl">{step.icon}</span>
                    <div>
                      <div className="text-xs font-bold text-gray-700">{step.title}</div>
                      <div className="text-xs text-gray-500">{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div className="text-center py-20 space-y-4">
            <div className="text-5xl animate-bounce">🔍</div>
            <div className="text-base font-bold text-gray-700">分析中...</div>
            <div className="text-sm text-gray-400">株価データを取得してAIが分析しています</div>
            <div className="flex justify-center gap-1 mt-4">
              {["データ取得", "テクニカル分析", "AI判定"].map((step, i) => (
                <div key={step} className="flex items-center gap-1">
                  <div className="text-xs text-gray-400 animate-pulse" style={{ animationDelay: `${i * 0.3}s` }}>
                    {step}
                  </div>
                  {i < 2 && <span className="text-gray-300 text-xs">→</span>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Result */}
        {result && !isLoading && (
          <div className="space-y-4">
            <VerdictCard analysis={result.analysis} />
            <StockMetrics data={result.stockData} />

            <div className="text-center pt-4">
              <button
                onClick={handleReset}
                className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-700 transition-colors text-sm"
              >
                別の銘柄を調べる
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-gray-200 mt-12 py-6">
        <div className="max-w-2xl mx-auto px-4 text-center text-xs text-gray-400 space-y-1">
          <div>AI株判定くん — 投資判断はあくまでも参考情報です</div>
          <div>投資は自己責任で行ってください。過去の実績は将来を保証しません。</div>
        </div>
      </footer>
    </div>
  );
}
