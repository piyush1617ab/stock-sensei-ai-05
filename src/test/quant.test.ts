import { describe, it, expect } from "vitest";
import type { PricePoint } from "@/services/stocks";
import {
  calculateSMA,
  calculateEMA,
  calculateRSI,
  calculateBollingerBands,
  computeAllIndicators,
} from "@/services/technicalAnalysis";
import { runBacktest } from "@/services/backtester";
import { optimizePortfolio } from "@/services/portfolioOptimizer";

function buildSyntheticBars(count: number, startPrice = 100): PricePoint[] {
  const bars: PricePoint[] = [];
  let price = startPrice;
  const baseTs = Date.UTC(2025, 0, 1);
  for (let i = 0; i < count; i++) {
    // Deterministic oscillating upward drift so both crossovers and reversions trigger
    const delta = Math.sin(i * 0.35) * 2.5 + 0.25;
    const open = price;
    const close = Math.max(10, +(price + delta).toFixed(2));
    const high = +(Math.max(open, close) + 1.2).toFixed(2);
    const low = +(Math.min(open, close) - 1.1).toFixed(2);
    const d = new Date(baseTs + i * 86400 * 1000);
    bars.push({
      date: d.toISOString().slice(0, 10),
      timestamp: d.getTime(),
      open,
      high,
      low,
      close,
      volume: 1_000_000 + i * 5000,
    });
    price = close;
  }
  return bars;
}

describe("Technical Analysis Engine", () => {
  it("computes SMA and EMA with accurate warm-up lengths", () => {
    const data = [10, 12, 14, 16, 18, 20];
    const sma3 = calculateSMA(data, 3);
    expect(Number.isNaN(sma3[0])).toBe(true);
    expect(Number.isNaN(sma3[1])).toBe(true);
    expect(sma3[2]).toBeCloseTo(12, 5);
    expect(sma3[5]).toBeCloseTo(18, 5);

    const ema3 = calculateEMA(data, 3);
    expect(ema3).toHaveLength(data.length);
    expect(ema3[ema3.length - 1]).toBeGreaterThan(16);
  });

  it("keeps RSI bounded in [0, 100] and Bollinger upper >= middle >= lower", () => {
    const bars = buildSyntheticBars(80);
    const closes = bars.map((b) => b.close);
    const rsi = calculateRSI(closes, 14);
    const validRsi = rsi.filter((v) => !Number.isNaN(v));
    expect(validRsi.length).toBeGreaterThan(40);
    for (const val of validRsi) {
      expect(val).toBeGreaterThanOrEqual(0);
      expect(val).toBeLessThanOrEqual(100);
    }

    const bb = calculateBollingerBands(closes, 20, 2);
    for (let i = 19; i < closes.length; i++) {
      expect(bb.upper[i]).toBeGreaterThanOrEqual(bb.middle[i]);
      expect(bb.middle[i]).toBeGreaterThanOrEqual(bb.lower[i]);
    }

    const all = computeAllIndicators(bars);
    expect(all.sma20).toHaveLength(bars.length);
    expect(all.macd.macdLine).toHaveLength(bars.length);
    expect(all.atr14).toHaveLength(bars.length);
  });
});

describe("Backtesting Engine", () => {
  it("rejects datasets shorter than 30 bars", () => {
    const shortBars = buildSyntheticBars(20);
    expect(() =>
      runBacktest(shortBars, {
        name: "MA Cross",
        type: "ma-cross",
        fastPeriod: 9,
        slowPeriod: 21,
        rsiOversold: 30,
        rsiOverbought: 70,
        stopLossPct: 3,
        takeProfitPct: 6,
        initialCapital: 100000,
      })
    ).toThrow(/30/);
  });

  it("produces consistent equity curve, drawdown, and risk metrics across strategy types", () => {
    const bars = buildSyntheticBars(160);
    for (const type of ["ma-cross", "rsi-reversion", "bb-breakout", "momentum"] as const) {
      const res = runBacktest(bars, {
        name: `Test ${type}`,
        type,
        fastPeriod: 9,
        slowPeriod: 21,
        rsiOversold: 35,
        rsiOverbought: 65,
        stopLossPct: 4,
        takeProfitPct: 8,
        initialCapital: 100000,
      });

      expect(res.equityCurve).toHaveLength(bars.length);
      expect(Number.isFinite(res.sharpeRatio)).toBe(true);
      expect(Number.isFinite(res.sortinoRatio)).toBe(true);
      expect(res.maxDrawdownPct).toBeGreaterThanOrEqual(0);
      expect(res.maxDrawdownPct).toBeLessThanOrEqual(100);
      expect(res.winningTrades + res.losingTrades).toBe(res.totalTrades);
    }
  });
});

describe("Markowitz Portfolio Optimizer", () => {
  it("computes normalized weights summing to 1 and generates efficient frontier points", () => {
    const symbols = ["RELIANCE.NS", "TCS.NS", "HDFCBANK.NS"];
    const series: Record<string, number[]> = {
      "RELIANCE.NS": Array.from({ length: 100 }, (_, i) => 0.001 + Math.sin(i * 0.2) * 0.015),
      "TCS.NS": Array.from({ length: 100 }, (_, i) => 0.0008 + Math.cos(i * 0.25) * 0.012),
      "HDFCBANK.NS": Array.from({ length: 100 }, (_, i) => 0.0006 + Math.sin(i * 0.4 + 1) * 0.014),
    };

    const opt = optimizePortfolio(symbols, series);
    expect(opt.assets).toHaveLength(3);
    expect(opt.frontierPoints.length).toBeGreaterThan(50);

    const sumWeights = (w: Record<string, number>) =>
      Object.values(w).reduce((acc, v) => acc + v, 0);

    for (const w of [
      opt.maxSharpePortfolio.weights,
      opt.minVolatilityPortfolio.weights,
      opt.equalWeightPortfolio.weights,
    ]) {
      const total = sumWeights(w);
      expect(total).toBeGreaterThanOrEqual(98);
      expect(total).toBeLessThanOrEqual(102);
    }
    expect(opt.minVolatilityPortfolio.annualVolatilityPct).toBeLessThanOrEqual(
      opt.maxSharpePortfolio.annualVolatilityPct + 1e-6
    );
  });
});
