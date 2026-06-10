"use client";

import { StockData } from "@/lib/stock/types";
import MiniChart from "./MiniChart";

function fmt(n: number | null, digits = 2): string {
  if (n === null) return "—";
  return n.toLocaleString("ja-JP", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function fmtLarge(n: number | null): string {
  if (n === null) return "不明";
  if (n >= 1e12) return `${(n / 1e12).toFixed(1)}兆円`;
  if (n >= 1e8) return `${(n / 1e8).toFixed(0)}億円`;
  if (n >= 1e4) return `${(n / 1e4).toFixed(0)}万`;
  return n.toLocaleString();
}

function RSIBar({ value }: { value: number | null }) {
  if (value === null) return <span className="text-gray-400 text-sm">データなし</span>;
  const color = value < 30 ? "text-blue-600" : value > 70 ? "text-red-600" : "text-green-600";
  const label = value < 30 ? "売られすぎ" : value > 70 ? "買われすぎ" : "中立";
  return (
    <div>
      <div className="flex justify-between text-xs text-gray-400 mb-1">
        <span>0</span><span>50</span><span>100</span>
      </div>
      <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
        <div className="absolute left-0 top-0 h-full bg-blue-100 rounded-l-full" style={{ width: "30%" }} />
        <div className="absolute right-0 top-0 h-full bg-red-100 rounded-r-full" style={{ width: "30%" }} />
        <div
          className="absolute top-0 w-3 h-full bg-gray-700 rounded-full"
          style={{ left: `calc(${value}% - 6px)` }}
        />
      </div>
      <div className={`text-sm font-bold mt-1 ${color}`}>{value} <span className="text-xs font-normal">({label})</span></div>
    </div>
  );
}

function Week52Bar({ price, low, high }: { price: number; low: number; high: number }) {
  const range = high - low || 1;
  const pos = ((price - low) / range) * 100;
  return (
    <div>
      <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden mb-1">
        <div
          className="absolute top-0 h-full bg-gray-700 rounded-full w-2"
          style={{ left: `calc(${pos}% - 4px)` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-400">
        <span>{fmt(low)}</span>
        <span className="text-gray-600 font-semibold">{fmt(price)}</span>
        <span>{fmt(high)}</span>
      </div>
    </div>
  );
}

interface Props {
  data: StockData;
}

export default function StockMetrics({ data }: Props) {
  const isPositive = data.changePercent >= 0;

  return (
    <div className="space-y-4">
      {/* Price header */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-xs text-gray-400 font-medium">{data.symbol}</div>
            <div className="text-xl font-bold text-gray-900 leading-tight">{data.name}</div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-black text-gray-900">
              {fmt(data.price)} <span className="text-lg font-normal text-gray-400">{data.currency}</span>
            </div>
            <div className={`text-base font-bold ${isPositive ? "text-green-600" : "text-red-600"}`}>
              {isPositive ? "▲" : "▼"} {Math.abs(data.changePercent).toFixed(2)}%
              <span className="text-sm font-normal ml-1">({isPositive ? "+" : ""}{fmt(data.change)})</span>
            </div>
          </div>
        </div>
        <MiniChart data={data.priceHistory} positive={isPositive} />
        <div className="text-xs text-gray-400 mt-1 text-right">過去30日間の価格推移</div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs text-gray-400 mb-1">RSI（勢い指標）</div>
          <RSIBar value={data.rsi} />
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs text-gray-400 mb-1">PER（割安度）</div>
          <div className="text-lg font-bold text-gray-800">
            {data.peRatio ? `${fmt(data.peRatio, 1)}倍` : "赤字/非公開"}
          </div>
          <div className="text-xs text-gray-400">15〜25倍が目安</div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs text-gray-400 mb-1">移動平均線</div>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-500">50日</span>
              <span className={`font-bold ${data.ma50 && data.price > data.ma50 ? "text-green-600" : "text-red-600"}`}>
                {fmt(data.ma50)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">200日</span>
              <span className={`font-bold ${data.ma200 && data.price > data.ma200 ? "text-green-600" : "text-red-600"}`}>
                {fmt(data.ma200)}
              </span>
            </div>
            <div className="text-gray-400 text-xs mt-1">
              現在値が上なら「上昇トレンド」
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-xl p-4">
          <div className="text-xs text-gray-400 mb-1">時価総額</div>
          <div className="text-base font-bold text-gray-800">{fmtLarge(data.marketCap)}</div>
          <div className="text-xs text-gray-400 mt-1">出来高: {fmtLarge(data.volume)}</div>
        </div>
      </div>

      {/* 52-week range */}
      <div className="bg-white border border-gray-200 rounded-xl p-4">
        <div className="text-xs text-gray-400 mb-2">52週の価格帯（年間の値動き幅）</div>
        <Week52Bar price={data.price} low={data.week52Low} high={data.week52High} />
      </div>

      <p className="text-xs text-gray-400 text-center">
        ※ このツールは投資判断の参考情報です。投資は自己責任で行ってください。
      </p>
    </div>
  );
}
