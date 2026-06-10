import { StockData, StockAnalysis, Verdict, RiskLevel } from "./types";
import { callDeepSeek } from "@/lib/ai/deepseek";

function formatNum(n: number | null, digits = 2): string {
  if (n === null) return "データなし";
  return n.toLocaleString("ja-JP", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

function formatLargeNum(n: number | null): string {
  if (n === null) return "不明";
  if (n >= 1e12) return `${(n / 1e12).toFixed(1)}兆`;
  if (n >= 1e8) return `${(n / 1e8).toFixed(0)}億`;
  if (n >= 1e4) return `${(n / 1e4).toFixed(0)}万`;
  return n.toLocaleString();
}

export async function analyzeStock(data: StockData): Promise<StockAnalysis> {
  const week52Range = data.week52High - data.week52Low;
  const pricePosition = week52Range > 0
    ? Math.round(((data.price - data.week52Low) / week52Range) * 100)
    : 50;

  const volumeRatio = data.avgVolume > 0
    ? (data.volume / data.avgVolume).toFixed(2)
    : "不明";

  const prompt = `あなたは経験豊富な株式投資アドバイザーです。以下のデータを元に、日本人の株式投資初心者向けに分析してください。

【銘柄情報】
- 銘柄名：${data.name}（${data.symbol}）
- 現在価格：${formatNum(data.price)} ${data.currency}
- 前日比：${data.changePercent >= 0 ? "+" : ""}${formatNum(data.changePercent)}%
- 出来高：${formatLargeNum(data.volume)}（平均比 ${volumeRatio}倍）

【テクニカル指標】
- RSI(14日)：${data.rsi ?? "計算不可"}（30以下＝売られすぎ、70以上＝買われすぎ）
- 50日移動平均：${formatNum(data.ma50)} ${data.currency}
- 200日移動平均：${formatNum(data.ma200)} ${data.currency}
- 現在価格が52週高値からの位置：上位${100 - pricePosition}%
- 52週高値：${formatNum(data.week52High)} / 52週安値：${formatNum(data.week52Low)}

【ファンダメンタルズ】
- 時価総額：${formatLargeNum(data.marketCap)}
- PER（株価収益率）：${data.peRatio ? formatNum(data.peRatio, 1) + "倍" : "該当なし（赤字or未公開）"}

以下のJSON形式で回答してください（コードブロックなし、JSONのみ）：
{
  "verdict": "強い買い" または "買い" または "様子見" または "売り" または "強い売り",
  "confidence": 50〜95の整数（判断の確信度%）,
  "riskLevel": "低リスク" または "中リスク" または "高リスク",
  "summary": "この銘柄の状況を初心者向けに2〜3文で説明",
  "reasons": ["理由1（具体的な数値を使って）", "理由2", "理由3"],
  "advice": "初心者への具体的なアドバイス1文（金額・タイミングなど）",
  "warnings": ["注意点1", "注意点2"]
}`;

  const raw = await callDeepSeek({
    systemPrompt: "株式投資分析の専門家として、初心者にもわかりやすく日本語で回答してください。必ず指定されたJSONフォーマットのみを返してください。",
    userPrompt: prompt,
  });

  let parsed: {
    verdict: Verdict;
    confidence: number;
    riskLevel: RiskLevel;
    summary: string;
    reasons: string[];
    advice: string;
    warnings: string[];
  };

  try {
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("JSON not found");
    parsed = JSON.parse(jsonMatch[0]);
  } catch {
    throw new Error("AI分析の結果を解析できませんでした。もう一度お試しください。");
  }

  const verdictColorMap: Record<Verdict, "green" | "yellow" | "red"> = {
    "強い買い": "green",
    "買い": "green",
    "様子見": "yellow",
    "売り": "red",
    "強い売り": "red",
  };

  return {
    verdict: parsed.verdict,
    verdictColor: verdictColorMap[parsed.verdict] ?? "yellow",
    confidence: Math.min(95, Math.max(50, parsed.confidence)),
    riskLevel: parsed.riskLevel,
    summary: parsed.summary,
    reasons: parsed.reasons ?? [],
    advice: parsed.advice,
    warnings: parsed.warnings ?? [],
  };
}
