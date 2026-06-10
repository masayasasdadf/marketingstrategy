export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  avgVolume: number;
  marketCap: number | null;
  peRatio: number | null;
  week52High: number;
  week52Low: number;
  ma50: number | null;
  ma200: number | null;
  rsi: number | null;
  priceHistory: { date: string; close: number }[];
  currency: string;
}

export type Verdict = "強い買い" | "買い" | "様子見" | "売り" | "強い売り";
export type RiskLevel = "低リスク" | "中リスク" | "高リスク";

export interface StockAnalysis {
  verdict: Verdict;
  verdictColor: "green" | "yellow" | "red";
  confidence: number;
  riskLevel: RiskLevel;
  summary: string;
  reasons: string[];
  advice: string;
  warnings: string[];
}

export interface StockResult {
  stockData: StockData;
  analysis: StockAnalysis;
}
