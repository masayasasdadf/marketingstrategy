"use client";

import { useState } from "react";
import { MeetingInput } from "@/lib/meeting/types";

type Props = {
  onSubmit: (input: MeetingInput) => void;
  isLoading: boolean;
};

const outputModes = [
  "新規事業",
  "広告戦略",
  "SEO戦略",
  "SaaS企画",
  "ローカルビジネス集客",
  "その他",
];

export default function IdeaForm({ onSubmit, isLoading }: Props) {
  const [form, setForm] = useState<MeetingInput>({
    idea: "",
    objective: "",
    targetHypothesis: "",
    competitors: "",
    budget: "",
    constraints: "",
    outputMode: "新規事業",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.idea.trim()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">
        ⚠️ 個人情報、顧客名、契約情報、未公開の機密情報は入力しないでください。
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          事業アイデア・施策 <span className="text-red-600">*</span>
        </label>
        <textarea
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800 min-h-[120px] resize-y"
          placeholder="例：30代女性向けのオーガニックコスメD2Cブランドを立ち上げたい。SNSマーケティングとサブスクリプションモデルを組み合わせて展開する予定。"
          value={form.idea}
          onChange={(e) => setForm({ ...form, idea: e.target.value })}
          required
          disabled={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            目的・ゴール <span className="text-gray-400 font-normal">（任意）</span>
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800"
            placeholder="例：初年度売上1億円、顧客獲得単価3,000円以下"
            value={form.objective}
            onChange={(e) => setForm({ ...form, objective: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            ターゲット仮説 <span className="text-gray-400 font-normal">（任意）</span>
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800"
            placeholder="例：都市部在住の30〜40代の健康意識が高い女性"
            value={form.targetHypothesis}
            onChange={(e) => setForm({ ...form, targetHypothesis: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            競合・市場環境 <span className="text-gray-400 font-normal">（任意）</span>
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800"
            placeholder="例：POLA、ORBIS、AHCなどの既存ブランドと競合"
            value={form.competitors}
            onChange={(e) => setForm({ ...form, competitors: e.target.value })}
            disabled={isLoading}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            予算・リソース <span className="text-gray-400 font-normal">（任意）</span>
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800"
            placeholder="例：マーケティング予算500万円/月、チーム5名"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            disabled={isLoading}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          制約条件 <span className="text-gray-400 font-normal">（任意）</span>
        </label>
        <textarea
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800 min-h-[80px] resize-y"
          placeholder="例：法規制の制約あり、既存ECサイトを活用する必要がある"
          value={form.constraints}
          onChange={(e) => setForm({ ...form, constraints: e.target.value })}
          disabled={isLoading}
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          出力モード
        </label>
        <select
          className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-800 bg-white"
          value={form.outputMode}
          onChange={(e) => setForm({ ...form, outputMode: e.target.value })}
          disabled={isLoading}
        >
          {outputModes.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={isLoading || !form.idea.trim()}
        className="w-full bg-gray-900 text-white py-4 px-6 rounded-lg font-semibold text-base hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
      >
        {isLoading ? "会議中..." : "AIマーケティング会議を開始する"}
      </button>
    </form>
  );
}
