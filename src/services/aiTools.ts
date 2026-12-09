import { stocksApi, type StockQuote, type NewsItem } from "./stocks";
import { computeAllIndicators } from "./technicalAnalysis";
import { runBacktest, type BacktestResult, type StrategyParams } from "./backtester";
import type { ResearchContextState } from "@/contexts/CopilotContext";

export interface ExecutedToolCall {
  name: string;
  args: Record<string, unknown>;
  status: "ok" | "error";
  timestamp: string;
  summary: string;
}

export interface CopilotTurnResult {
  answer: string;
  toolCalls: ExecutedToolCall[];
}

function nowIso(): string {
  return new Date().toISOString().slice(11, 19) + " UTC";
}

export async function toolGetStockQuote(symbol: string, exchange = "NSE"): Promise<StockQuote> {
  return stocksApi.quote(symbol.toUpperCase(), exchange);
}

export async function toolGetTechnicalIndicators(symbol: string, exchange = "NSE") {
  const hist = await stocksApi.history(symbol.toUpperCase(), exchange, "1y");
  const ind = computeAllIndicators(hist.points);
  const n = hist.points.length - 1;
  return {
    symbol: symbol.toUpperCase(),
    exchange,
    bars: hist.points.length,
    latestDate: hist.points[n]?.date,
    close: hist.points[n]?.close,
    ema9: +ind.ema9[n]?.toFixed(2),
    ema21: +ind.ema21[n]?.toFixed(2),
    ema50: +ind.ema50[n]?.toFixed(2),
    rsi14: +ind.rsi14[n]?.toFixed(2),
    macd: +ind.macd.macdLine[n]?.toFixed(3),
    macdSignal: +ind.macd.signalLine[n]?.toFixed(3),
    atr14: +ind.atr14[n]?.toFixed(2),
  };
}

export async function toolCompareStocks(symbols: string[], exchange = "NSE") {
  const { quotes } = await stocksApi.quotes(
    symbols.slice(0, 3).map((s) => ({ symbol: s.toUpperCase(), exchange }))
  );
  return quotes;
}

export async function toolGetMarketNews(symbol: string, exchange = "NSE"): Promise<NewsItem[]> {
  const { items } = await stocksApi.news(symbol.toUpperCase(), exchange);
  return items;
}

export async function toolRunBacktest(
  symbol: string,
  exchange: string,
  params: Partial<StrategyParams>
): Promise<BacktestResult> {
  const hist = await stocksApi.history(symbol.toUpperCase(), exchange, "5y");
  const fullParams: StrategyParams = {
    name: params.name || `EMA Cross (${params.fastPeriod ?? 10}/${params.slowPeriod ?? 50})`,
    type: params.type || "ma-cross",
    fastPeriod: params.fastPeriod ?? 10,
    slowPeriod: params.slowPeriod ?? 50,
    rsiOversold: params.rsiOversold ?? 30,
    rsiOverbought: params.rsiOverbought ?? 70,
    stopLossPct: params.stopLossPct ?? 3,
    takeProfitPct: params.takeProfitPct ?? 7,
    initialCapital: params.initialCapital ?? 100000,
  };
  return runBacktest(hist.points, fullParams);
}

export function toolExplainFinancialConcept(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes("sharpe") || t.includes("sortino")) {
    return [
      "### Sharpe Ratio vs. Sortino Ratio",
      "",
      "**1. Sharpe Ratio** measures excess return per unit of *total* volatility (both upside and downside):",
      "$$\\text{Sharpe} = \\frac{R_p - R_f}{\\sigma_p}$$",
      "",
      "**2. Sortino Ratio** isolates *downside deviation* $\\sigma_d$ below the minimum acceptable return (MAR / risk-free rate), so positive volatility spikes are not penalized:",
      "$$\\text{Sortino} = \\frac{R_p - R_f}{\\sigma_d}$$",
      "",
      "**When they diverge:** A trend-following or breakout strategy with large upside outliers will often show a modest Sharpe (1.1) but a much stronger Sortino (1.8+) because upside variance inflates $\\sigma_p$ without increasing downside risk.",
    ].join("\n");
  }
  if (t.includes("markowitz") || t.includes("frontier") || t.includes("efficient")) {
    return [
      "### Markowitz Mean-Variance Efficient Frontier",
      "",
      "Given asset expected returns $\\mu$ and covariance matrix $\\Sigma$, portfolio variance for weights $w$ is $\\sigma_p^2 = w^T \\Sigma w$.",
      "- **Minimum Variance Portfolio:** Minimizes $w^T \\Sigma w$ subject to $\\sum w_i = 1$.",
      "- **Tangency (Max Sharpe) Portfolio:** Maximizes $(w^T \\mu - R_f) / \\sqrt{w^T \\Sigma w}$.",
      "- **Key Limitation:** Sample covariance and mean return estimates are sensitive to estimation error out-of-sample.",
    ].join("\n");
  }
  return [
    "### Quantitative Research Reference",
    "",
    "- **RSI (14):** Momentum oscillator bounded in $[0, 100]$ comparing average gains vs. losses.",
    "- **MACD (12, 26, 9):** Trend-momentum difference between 12-EMA and 26-EMA against a 9-EMA signal line.",
    "- **Maximum Drawdown (MDD):** Largest peak-to-trough percentage decline in equity before a new peak.",
  ].join("\n");
}

function extractTickers(text: string): string[] {
  const stop = new Set([
    "THE", "AND", "FOR", "WITH", "WHAT", "WHY", "HOW", "RUN", "EMA", "RSI", "MACD",
    "COMPARE", "BETWEEN", "THIS", "MY", "SHARPE", "SORTINO", "BACKTEST", "STRATEGY",
    "PORTFOLIO", "RISK", "NEWS", "STOCK", "STOCKS", "NSE", "BSE", "USD", "INR", "PLEASE",
  ]);
  const matches = text.toUpperCase().match(/\b[A-Z]{2,12}\b/g) || [];
  return Array.from(new Set(matches.filter((m) => !stop.has(m))));
}

export async function executeCopilotTurn(
  prompt: string,
  ctx: ResearchContextState,
  shareContext: boolean
): Promise<CopilotTurnResult> {
  const q = prompt.trim();
  const lower = q.toLowerCase();
  const toolCalls: ExecutedToolCall[] = [];
  const activeSymbol = (shareContext && ctx.symbol) || "RELIANCE";
  const activeExchange = (shareContext && ctx.exchange) || "NSE";

  // 1. Run backtest with requested EMA parameters (e.g. "Run this strategy with 10/50 EMA parameters")
  const emaMatch = q.match(/(\d{1,2})\s*\/\s*(\d{1,3})/);
  if ((lower.includes("run") || lower.includes("backtest") || lower.includes("test")) && (emaMatch || lower.includes("strategy"))) {
    const fast = emaMatch ? Number(emaMatch[1]) : ctx.strategy?.fastPeriod ?? 10;
    const slow = emaMatch ? Number(emaMatch[2]) : ctx.strategy?.slowPeriod ?? 50;
    try {
      const res = await toolRunBacktest(activeSymbol, activeExchange, {
        type: (ctx.strategy?.type as StrategyParams["type"]) || "ma-cross",
        fastPeriod: fast,
        slowPeriod: slow,
      });
      toolCalls.push({
        name: "run_backtest",
        args: { symbol: activeSymbol, exchange: activeExchange, fastPeriod: fast, slowPeriod: slow },
        status: "ok",
        timestamp: nowIso(),
        summary: `${res.totalTrades} trades, Return ${res.totalReturnPct}%, Sharpe ${res.sharpeRatio}`,
      });
      const sampleWarning =
        res.totalTrades < 10
          ? `\n\n> **Statistical Note:** Only ${res.totalTrades} closed trades occurred over this window; treat metrics cautiously.`
          : "";
      return {
        toolCalls,
        answer: [
          `Executed **${res.strategyName}** on **${activeSymbol} (${activeExchange}, 5Y daily/weekly bars)**:`,
          "",
          `| Metric | Value |`,
          `| :--- | ---: |`,
          `| Strategy Return | ${res.totalReturnPct >= 0 ? "+" : ""}${res.totalReturnPct}% |`,
          `| Buy & Hold Benchmark | ${res.benchmarkReturnPct >= 0 ? "+" : ""}${res.benchmarkReturnPct}% |`,
          `| CAGR | ${res.cagrPct}% |`,
          `| Sharpe / Sortino | ${res.sharpeRatio} / ${res.sortinoRatio} |`,
          `| Max Drawdown | -${res.maxDrawdownPct}% |`,
          `| Win Rate / Profit Factor | ${res.winRatePct}% / ${res.profitFactor} (${res.totalTrades} trades) |`,
          sampleWarning,
        ].join("\n"),
      };
    } catch (err) {
      toolCalls.push({
        name: "run_backtest",
        args: { symbol: activeSymbol, fastPeriod: fast, slowPeriod: slow },
        status: "error",
        timestamp: nowIso(),
        summary: err instanceof Error ? err.message : "Backtest failed",
      });
    }
  }

  // 2. Why did my strategy underperform?
  if (lower.includes("underperform") || (lower.includes("why") && lower.includes("strategy"))) {
    if (shareContext && ctx.strategy && ctx.strategy.totalReturnPct !== undefined) {
      const s = ctx.strategy;
      toolCalls.push({
        name: "get_backtest_results",
        args: { symbol: activeSymbol, strategy: s.type, fast: s.fastPeriod, slow: s.slowPeriod },
        status: "ok",
        timestamp: nowIso(),
        summary: `Strategy ${s.totalReturnPct}% vs Benchmark ${s.benchmarkReturnPct}%`,
      });
      const diff = +((s.totalReturnPct ?? 0) - (s.benchmarkReturnPct ?? 0)).toFixed(2);
      return {
        toolCalls,
        answer: [
          `### Diagnostic Analysis — ${activeSymbol} (${s.type.toUpperCase()} ${s.fastPeriod}/${s.slowPeriod})`,
          "",
          `- **Observed Spread:** Strategy returned **${s.totalReturnPct}%** vs. Buy & Hold **${s.benchmarkReturnPct}%** (spread: **${diff >= 0 ? "+" : ""}${diff}%**).`,
          `- **Risk & Drawdown:** Max drawdown was **-${s.maxDrawdownPct}%** with Sharpe **${s.sharpeRatio}** across **${s.totalTrades}** closed trades.`,
          "",
          "**Primary drivers in trend-following EMA systems:**",
          "1. **Whipsaw in sideways regimes:** Short fast/slow periods trigger false crossovers during range-bound consolidation, accumulating stop-outs.",
          "2. **Lagging re-entry after sharp V-rebounds:** Waiting for the slow EMA confirmation misses the first leg of recovery rallies that Buy & Hold captures.",
          "3. **Stop-loss tightness (`" + s.stopLossPct + "%`):** Tight stops relative to daily ATR can exit winning trends prematurely during normal volatility.",
        ].join("\n"),
      };
    }
  }

  // 3. Compare two or more stocks
  if (lower.includes("compare")) {
    const tickers = extractTickers(q);
    const pair = tickers.length >= 2 ? tickers.slice(0, 3) : shareContext && ctx.comparisonSymbols?.length ? ctx.comparisonSymbols : ["TCS", "INFY"];
    try {
      const quotes = await toolCompareStocks(pair, activeExchange);
      toolCalls.push({
        name: "compare_stocks",
        args: { symbols: pair },
        status: "ok",
        timestamp: nowIso(),
        summary: `Retrieved ${quotes.length} live quotes`,
      });
      if (quotes.length > 0) {
        const rows = quotes.map(
          (item) =>
            `| **${item.symbol}** | ${item.currency === "INR" ? "₹" : "$"}${item.price.toFixed(2)} | ${item.changePercent >= 0 ? "+" : ""}${item.changePercent.toFixed(2)}% | ${item.rsi} | ${item.trend} |`
        );
        return {
          toolCalls,
          answer: [
            `### Live Comparison (${pair.join(" vs. ")})`,
            "",
            "| Ticker | Last Price | 1D Change | RSI (14) | Trend |",
            "| :--- | ---: | ---: | ---: | :--- |",
            ...rows,
            "",
            `*Source: Yahoo Finance (${nowIso()}). Note: RSI and moving-average trend signals describe recent price momentum, not intrinsic fair value.*`,
          ].join("\n"),
        };
      }
    } catch {
      // fall through
    }
  }

  // 4. Concept explanation (Sharpe vs Sortino, Markowitz, etc.)
  if (lower.includes("sharpe") || lower.includes("sortino") || lower.includes("markowitz") || lower.includes("difference between")) {
    toolCalls.push({
      name: "explain_financial_concept",
      args: { topic: q },
      status: "ok",
      timestamp: nowIso(),
      summary: "Returned mathematical definition & interpretation",
    });
    return { toolCalls, answer: toolExplainFinancialConcept(q) };
  }

  // 5. Portfolio risks (uses real localStorage watchlist/portfolio — never fabricates holdings!)
  if (lower.includes("portfolio")) {
    const raw = localStorage.getItem("tradesense_local_user");
    toolCalls.push({
      name: "get_portfolio_summary",
      args: { authenticated: Boolean(raw) },
      status: "ok",
      timestamp: nowIso(),
      summary: raw ? "Checked authenticated session holdings" : "No authenticated portfolio holdings",
    });
    if (!raw) {
      return {
        toolCalls,
        answer:
          "No portfolio holdings are currently loaded because you are not signed in with saved positions. Sign in and add holdings in **Portfolio**, or select assets in **Portfolio Optimization (`/advanced`)** to compute covariance, volatility, and Sharpe-optimal weights.",
      };
    }
  }

  // 6. Quote / Technicals / News lookup for mentioned or active ticker
  const mentioned = extractTickers(q);
  const targetSym = mentioned[0] || activeSymbol;
  if (lower.includes("news")) {
    try {
      const items = await toolGetMarketNews(targetSym, activeExchange);
      toolCalls.push({
        name: "get_market_news",
        args: { symbol: targetSym, exchange: activeExchange },
        status: "ok",
        timestamp: nowIso(),
        summary: `Retrieved ${items.length} headlines`,
      });
      if (items.length === 0) {
        return { toolCalls, answer: `No recent news headlines were returned for **${targetSym}**.` };
      }
      return {
        toolCalls,
        answer: [
          `### Recent Headlines for ${targetSym}`,
          "",
          ...items.slice(0, 5).map((n) => `- **${n.title}** — *${n.source}* (${n.time})`),
        ].join("\n"),
      };
    } catch {
      // continue
    }
  }

  try {
    const [quote, tech] = await Promise.all([
      toolGetStockQuote(targetSym, activeExchange),
      toolGetTechnicalIndicators(targetSym, activeExchange),
    ]);
    toolCalls.push(
      {
        name: "get_stock_quote",
        args: { symbol: targetSym, exchange: activeExchange },
        status: "ok",
        timestamp: nowIso(),
        summary: `${quote.ticker} @ ${quote.price} (${quote.changePercent >= 0 ? "+" : ""}${quote.changePercent}%)`,
      },
      {
        name: "get_technical_indicators",
        args: { symbol: targetSym, exchange: activeExchange },
        status: "ok",
        timestamp: nowIso(),
        summary: `RSI ${tech.rsi14}, EMA21 ${tech.ema21}, EMA50 ${tech.ema50}`,
      }
    );
    const cur = quote.currency === "INR" ? "₹" : "$";
    return {
      toolCalls,
      answer: [
        `### ${quote.name} (\`${quote.ticker}\`)`,
        "",
        `- **Last Price:** ${cur}${quote.price.toFixed(2)} (${quote.changePercent >= 0 ? "+" : ""}${quote.changePercent.toFixed(2)}% 1D)`,
        `- **Momentum & Trend:** RSI(14) = **${tech.rsi14}**, EMA(21) = ${cur}${tech.ema21}, EMA(50) = ${cur}${tech.ema50}, ATR(14) = ${cur}${tech.atr14}`,
        `- **MACD:** ${tech.macd} vs. Signal ${tech.macdSignal} (${quote.trend})`,
        "",
        `Try asking: *"Compare ${targetSym} and INFY"*, *"Run this strategy with 10/50 EMA parameters"*, or *"What is the difference between Sharpe and Sortino?"*`,
      ].join("\n"),
    };
  } catch {
    return {
      toolCalls,
      answer:
        "I am **Barter AI**, your context-aware research copilot. Ask me to fetch a stock quote, compare two tickers (`Compare TCS and INFY`), run a backtest (`Run 10/50 EMA on RELIANCE`), inspect news, or explain quantitative concepts.",
    };
  }
}
