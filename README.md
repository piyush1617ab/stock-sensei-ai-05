# Trade Sense — AI Market Terminal & Quant Platform

> **Trade Sense** is an intelligent, one-stop market terminal engineered for both **beginners** seeking clarity and **advanced traders & quants** requiring rigorous technical analysis, systematic strategy backtesting, and machine-learning portfolio optimization.

---

## 🌟 Core Feature Highlights

### 1. 🤖 Guiding & Teaching with LLM (Trade Sense Academy)
- **Beginner to Quant Curriculum**: 19 comprehensive modules spanning stock ownership, order types, financial statement analysis, valuation metrics, systematic trading, Sharpe/Sortino ratios, and modern portfolio theory.
- **Embedded AI Market Mentor**: Contextual Gemini-powered tutor equipped with dual modes:
  - *Beginner Mode*: Plain English "Explain Like I'm 5" (ELI5) explanations with rupee examples.
  - *Quant Mode*: Mathematical rigor, statistical edge, and risk-adjusted breakdown.
- **Interactive Calculators**: Built-in SIP compounder, position sizing manager, and P/E valuation benchmark tools.

### 2. 📰 Bloomberg-Style Personalized AI News Wire
- **Curated Multi-Asset Feed**: Real-time regulatory filings, earnings reports, macro updates, and sector rotation news.
- **AI Executive Summary (TL;DR)**: Synthesizes complex market news into 3 clear, actionable bullet points.
- **AI Sentiment & Quantified Bias**: Bullish, Bearish, or Neutral rating with confidence percentage (e.g. `89% Bullish`) and impact horizon (`1-3 days` vs `6-12 months`).
- **Strategic Trader's Take**: Deep analysis of potential market overreactions/underreactions, key support/resistance levels, and peer-group ripple effects.

---

## 🚀 Progressive 4-Tier Stock Analysis Architecture

### 📊 V1 — Useful Stock Research Platform (`/stock/:symbol`)
- **Global & Indian Coverage**: Seamless resolution for NSE, BSE, NASDAQ, and NYSE equities.
- **Deep Fundamental Analysis**: P/E, Forward P/E, P/B, EV/EBITDA, Dividend Yield, Debt-to-Equity, ROE, ROCE, and current ratios.
- **Interactive Multi-Timeframe Charts**: Dynamic 1W, 1M, 3M, 6M, 1Y, and 5Y price histories.
- **Cloud-Synced Watchlists & Price Alerts**: Real-time tracking and custom threshold notifications.

### 📈 V2 — Technical Analysis Workbench & Screener (`/technicals`)
- **Indicator Suite**: Real-time calculation of EMA (9, 21, 50, 200), SMA (20, 50, 200), RSI (14), MACD (12, 26, 9 with histogram), Bollinger Bands (20, 2), Stochastic (%K, %D), and ATR (14).
- **Automated Candlestick & Pattern Detection**:
  - *Candlesticks*: Bullish/Bearish Engulfing, Hammer, Shooting Star, Doji.
  - *Trend Signals*: 50/200 Golden Cross, Death Cross, MACD crossovers, RSI overbought/oversold extremes, and Bollinger Band squeezes.
- **Multi-Factor Screener**: Screen equities by momentum thresholds, moving average alignment, and fundamental sector filters.

### 🧪 V3 — Quant Research & Backtest Lab (`/quant`)
- **Visual Strategy Builder**: Construct rules without coding (Moving Average Cross, RSI Mean Reversion, Bollinger Breakouts, Momentum Trend).
- **Event-Driven Backtest Simulator**: Evaluates strategies against up to 5 years of daily historical data.
- **Quantitative Performance Analytics**:
  - Compound Annual Growth Rate (CAGR %)
  - Sharpe Ratio & Sortino Ratio
  - Maximum Drawdown (MDD %) & Drawdown duration
  - Win Rate %, Profit Factor, and Average Trade Return %
- **Equity Curve vs Benchmark Chart**: Compares strategy compounding directly against Buy & Hold benchmark.
- **Trade Execution Audit Log**: Detailed trade entries, exits, percentage returns, and exit trigger reasons.

### 🧠 V4 — Advanced Platform: Portfolio Optimization & ML Research (`/advanced`)
- **Modern Portfolio Theory (Markowitz Optimization)**:
  - Mean-Variance Efficient Frontier visualization via Monte Carlo simulation (400+ portfolios).
  - Identification of **Maximum Sharpe Portfolio** (tangency portfolio) and **Minimum Volatility Portfolio**.
  - Dynamic covariance/correlation matrix and asset allocation weightings.
- **Universal TGT Deep Learning Engine**:
  - Architectural integration with `StockSensei_Universal_TGT_v3.py`:
    - **GCN (Graph Convolutional Network)**: Models sector peer correlation and contagion.
    - **GRU**: Models sequential short-term price momentum and order flow dynamics.
    - **Transformer**: Multi-head self-attention capturing macro cycles and long-range dependencies.
    - **Fusion Head**: Produces 5-day probabilistic price paths and directional conviction.
- **Custom Python Strategy Sandbox**: Interactive Python-syntax strategy template environment for quantitative researchers.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Lucide React, Recharts, Radix UI (shadcn/ui), TanStack Query, React Router DOM.
- **Backend & Cloud**: Supabase Edge Functions (Deno / TypeScript), Yahoo Finance API integration, Google Gemini 1.5 Flash (SSE streaming).
- **Quant & ML Core**: PyTorch (GCN, GRU, Transformer), Python 3.11, pandas, numpy, scikit-learn, ta.

---

## 💻 Getting Started

### Prerequisites
- Node.js (v18+) & npm

### Development Server
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
```
*(Windows Note: npm scripts are configured with direct node paths to ensure seamless execution in directories containing ampersands `&`.)*
