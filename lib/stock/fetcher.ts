import YahooFinance from "yahoo-finance2";
import { StockData } from "./types";

const yahooFinance = new YahooFinance();

function calcRSI(closes: number[], period = 14): number | null {
  if (closes.length < period + 1) return null;
  const changes = closes.slice(1).map((v, i) => v - closes[i]);
  const recent = changes.slice(-period);
  const gains = recent.filter((c) => c > 0);
  const losses = recent.filter((c) => c < 0).map(Math.abs);
  const avgGain = gains.reduce((a, b) => a + b, 0) / period;
  const avgLoss = losses.reduce((a, b) => a + b, 0) / period;
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return Math.round(100 - 100 / (1 + rs));
}

function calcMA(closes: number[], period: number): number | null {
  if (closes.length < period) return null;
  const slice = closes.slice(-period);
  return slice.reduce((a, b) => a + b, 0) / period;
}

export async function fetchStockData(query: string): Promise<StockData> {
  // Search for ticker if query looks like a company name
  let symbol = query.trim().toUpperCase();

  if (symbol.includes(" ") || symbol.length > 6) {
    const results = await yahooFinance.search(query, { newsCount: 0 });
    const first = results.quotes?.[0];
    if (!first || !("symbol" in first)) {
      throw new Error(`「${query}」の銘柄が見つかりませんでした。ティッカーシンボル（例：AAPL）で試してください。`);
    }
    symbol = String(first.symbol);
  }

  const [quote, history] = await Promise.all([
    yahooFinance.quote(symbol),
    yahooFinance.historical(symbol, {
      period1: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      period2: new Date().toISOString().split("T")[0],
      interval: "1d",
    }),
  ]);

  if (!quote.regularMarketPrice) {
    throw new Error(`「${symbol}」のデータを取得できませんでした。`);
  }

  const closes = history.map((h) => h.close ?? 0).filter((v) => v > 0);
  const priceHistory = history
    .slice(-30)
    .map((h) => ({ date: h.date.toISOString().split("T")[0], close: h.close ?? 0 }));

  return {
    symbol,
    name: quote.longName ?? quote.shortName ?? symbol,
    price: quote.regularMarketPrice,
    change: quote.regularMarketChange ?? 0,
    changePercent: quote.regularMarketChangePercent ?? 0,
    volume: quote.regularMarketVolume ?? 0,
    avgVolume: quote.averageDailyVolume3Month ?? quote.averageDailyVolume10Day ?? 0,
    marketCap: quote.marketCap ?? null,
    peRatio: quote.trailingPE ?? null,
    week52High: quote.fiftyTwoWeekHigh ?? quote.regularMarketPrice,
    week52Low: quote.fiftyTwoWeekLow ?? quote.regularMarketPrice,
    ma50: calcMA(closes, 50),
    ma200: calcMA(closes, 200),
    rsi: calcRSI(closes),
    priceHistory,
    currency: quote.currency ?? "USD",
  };
}
