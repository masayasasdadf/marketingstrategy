import { NextRequest, NextResponse } from "next/server";
import { fetchStockData } from "@/lib/stock/fetcher";
import { analyzeStock } from "@/lib/stock/analyzer";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();

    if (!query?.trim()) {
      return NextResponse.json({ error: "銘柄名またはティッカーを入力してください。" }, { status: 400 });
    }

    const stockData = await fetchStockData(query.trim());
    const analysis = await analyzeStock(stockData);

    return NextResponse.json({ stockData, analysis });
  } catch (error) {
    const message = error instanceof Error ? error.message : "不明なエラーが発生しました。";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
