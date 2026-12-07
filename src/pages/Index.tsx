import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  BookOpen,
  Bot,
  TrendingUp,
  BarChart2,
  LineChart,
  FlaskConical,
  BrainCircuit,
  Radio,
  Zap,
  CheckCircle2,
  Layers,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SearchBar } from "@/components/SearchBar";
import { StockCard } from "@/components/StockCard";
import { Skeleton } from "@/components/Skeleton";
import { useStocks } from "@/hooks/useStock";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useAuth } from "@/contexts/AuthContext";
import { POPULAR_INDIAN, GLOBAL_STOCKS, TICKER_ITEMS } from "@/data/catalog";
import { BLOOMBERG_STYLE_NEWS_FEED } from "@/services/aiNews";

function MarketTicker() {
  const { data } = useStocks(TICKER_ITEMS.map((t) => ({ symbol: t.symbol, exchange: "NSE" })));
  const items = data?.quotes || [];
  if (items.length === 0) {
    return <div className="h-12 border-y border-border bg-card/50"><Skeleton className="h-full" /></div>;
  }
  const doubled = [...items, ...items];
  return (
    <div className="border-y border-border bg-card/50 py-3 marquee">
      <div className="marquee-track">
        {doubled.map((q, i) => {
          const positive = q.changePercent >= 0;
          const meta = TICKER_ITEMS.find((t) => t.symbol === q.ticker || t.symbol === q.symbol);
          return (
            <div key={i} className="flex items-center gap-2 text-sm">
              <span className="font-semibold">{meta?.display || q.symbol}</span>
              <span className="tabular-nums font-mono">{q.price.toFixed(2)}</span>
              <span className={`tabular-nums font-mono text-xs font-semibold ${positive ? "text-emerald-400" : "text-rose-400"}`}>
                {positive ? "+" : ""}{q.changePercent.toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StockGrid({ symbols, exchange = "NSE" }: { symbols: { symbol: string; exchange?: string }[]; exchange?: string }) {
  const { data, isLoading } = useStocks(symbols.map((s) => ({ symbol: s.symbol, exchange: s.exchange || exchange })));
  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {symbols.map((s) => <Skeleton key={s.symbol} height={140} />)}
      </div>
    );
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {(data?.quotes || []).map((q) => <StockCard key={q.symbol} quote={q} />)}
    </div>
  );
}

function WatchlistSection() {
  const { user } = useAuth();
  const { items } = useWatchlist();
  if (!user || items.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 lg:px-6 mt-16">
      <h2 className="text-2xl font-extrabold tracking-tight mb-5">Your Watchlist</h2>
      <StockGrid symbols={items.map((i) => ({ symbol: i.symbol, exchange: i.exchange }))} />
    </section>
  );
}

export default function Index() {
  const featuredNews = BLOOMBERG_STYLE_NEWS_FEED.slice(0, 3);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-hero">
        <div className="mx-auto max-w-5xl px-4 lg:px-6 pt-20 pb-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/60 px-3.5 py-1 text-xs font-medium text-foreground animate-fade-in">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Trade Sense Terminal · Institutional Equities & Systematic Quant Lab
          </div>

          <h1 className="mt-6 text-4xl sm:text-6xl font-extrabold tracking-tight animate-slide-up">
            Master Every Trade. <br className="hidden sm:block" />
            <span className="gradient-text">From Beginner to Quant.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-muted-foreground animate-slide-up leading-relaxed">
            AI-driven stock intelligence, Bloomberg-style news synthesis,
            deep fundamental valuation, multi-factor technical screeners, and systematic backtesting — unified in one terminal.
          </p>

          <div className="mx-auto mt-8 max-w-2xl animate-slide-up">
            <SearchBar placeholder="Search any stock worldwide (e.g. RELIANCE, TCS, AAPL, NVDA)..." />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/technicals"
              className="gradient-primary text-white rounded-xl px-5 py-2.5 font-semibold shadow-md hover:opacity-90 transition inline-flex items-center gap-2 text-sm"
            >
              <LineChart size={16} /> Open V2 Technical Workbench
            </Link>
            <Link
              to="/quant"
              className="border border-border bg-card text-foreground rounded-xl px-5 py-2.5 font-semibold hover:bg-accent transition inline-flex items-center gap-2 text-sm"
            >
              <FlaskConical size={16} /> V3 Quant Backtesting
            </Link>
            <Link
              to="/news"
              className="border border-border bg-card text-foreground rounded-xl px-5 py-2.5 font-semibold hover:bg-accent transition inline-flex items-center gap-2 text-sm"
            >
              <Radio size={16} /> AI News Wire
            </Link>
          </div>
        </div>
      </section>

      <MarketTicker />

      {/* 4-Tier Stock Analysis Architecture Showcase */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6 mt-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Progressive 4-Tier Architecture
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight mt-1">
            Engineered for Beginners & Advanced Quants
          </h2>
          <p className="text-sm text-muted-foreground mt-2">
            Seamlessly navigate from fundamental company research to automated pattern detection,
            systematic strategy backtesting, and machine-learning portfolio optimization.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* V1 Card */}
          <Link
            to="/stock/RELIANCE"
            className="group rounded-2xl border border-border bg-card p-6 shadow-card hover:border-primary/50 transition flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition">
                <BarChart2 className="h-5 w-5" />
              </div>
              <div className="text-xs font-mono font-bold text-sky-400">TIER 1</div>
              <h3 className="font-bold text-lg text-foreground mt-1">V1 Stock Research</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Company fundamentals, valuation ratios (P/E, P/B, EV/EBITDA), solvency scores, and interactive price history.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-border flex items-center justify-between text-xs font-semibold text-sky-400">
              Explore Research <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
            </div>
          </Link>

          {/* V2 Card */}
          <Link
            to="/technicals"
            className="group rounded-2xl border border-border bg-card p-6 shadow-card hover:border-emerald-500/50 transition flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition">
                <LineChart className="h-5 w-5" />
              </div>
              <div className="text-xs font-mono font-bold text-emerald-400">TIER 2</div>
              <h3 className="font-bold text-lg text-foreground mt-1">V2 Technical Analysis</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Multi-indicator workbench (EMA 9/21/50/200, RSI, MACD, Bollinger), automated pattern detection, and multi-factor screener.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-border flex items-center justify-between text-xs font-semibold text-emerald-400">
              Launch Screener <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
            </div>
          </Link>

          {/* V3 Card */}
          <Link
            to="/quant"
            className="group rounded-2xl border border-border bg-card p-6 shadow-card hover:border-purple-500/50 transition flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition">
                <FlaskConical className="h-5 w-5" />
              </div>
              <div className="text-xs font-mono font-bold text-purple-400">TIER 3</div>
              <h3 className="font-bold text-lg text-foreground mt-1">V3 Quant Lab</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Visual algorithmic strategy builder, event-driven backtesting engine, and quantitative risk evaluation (Sharpe, MDD, CAGR).
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-border flex items-center justify-between text-xs font-semibold text-purple-400">
              Build Strategy <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
            </div>
          </Link>

          {/* V4 Card */}
          <Link
            to="/advanced"
            className="group rounded-2xl border border-border bg-card p-6 shadow-card hover:border-indigo-500/50 transition flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold mb-4 group-hover:scale-110 transition">
                <BrainCircuit className="h-5 w-5" />
              </div>
              <div className="text-xs font-mono font-bold text-indigo-400">TIER 4</div>
              <h3 className="font-bold text-lg text-foreground mt-1">V4 ML & Portfolio</h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                Markowitz Efficient Frontier portfolio optimizer, custom Python quant runner, and Universal TGT Deep Learning Engine.
              </p>
            </div>
            <div className="mt-5 pt-3 border-t border-border flex items-center justify-between text-xs font-semibold text-indigo-400">
              Optimize Portfolio <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition" />
            </div>
          </Link>
        </div>
      </section>

      {/* Bloomberg-Style Breaking News Feed Spotlight */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6 mt-16">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              Bloomberg-Style Market Intelligence Wire
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              AI-Summarized Breaking News
            </h2>
          </div>
          <Link
            to="/news"
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            Open Full News Terminal <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredNews.map((news) => {
            const isBull = news.sentiment === "Bullish";
            const isBear = news.sentiment === "Bearish";
            return (
              <div
                key={news.id}
                className="rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col justify-between gap-4 hover:border-primary/40 transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                      {news.ticker}
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isBull
                          ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                          : isBear
                          ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                          : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                      }`}
                    >
                      {news.confidence}% {news.sentiment}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-foreground line-clamp-2 mt-1">
                    {news.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                    {news.aiSummary[0]}
                  </p>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {news.time}
                  </span>
                  <Link
                    to="/news"
                    className="text-primary font-semibold hover:underline"
                  >
                    Read AI Takeaway →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <WatchlistSection />

      {/* Popular Indian Stocks */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6 mt-16">
        <div className="flex items-end justify-between mb-5">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">Popular Indian Equities</h2>
            <p className="text-sm text-muted-foreground mt-1">Real-time quotes & technical signals from NSE</p>
          </div>
          <TrendingUp className="h-5 w-5 text-primary" />
        </div>
        <StockGrid symbols={POPULAR_INDIAN.map((s) => ({ symbol: s.symbol, exchange: s.exchange }))} />
      </section>

      {/* Global Stocks */}
      <section className="mx-auto max-w-7xl px-4 lg:px-6 mt-16 mb-12">
        <h2 className="text-2xl font-extrabold tracking-tight mb-5">Global Tech & Mega-Caps</h2>
        <StockGrid symbols={GLOBAL_STOCKS.map((s) => ({ symbol: s.symbol, exchange: s.exchange }))} />
      </section>

      <Footer />
    </div>
  );
}
