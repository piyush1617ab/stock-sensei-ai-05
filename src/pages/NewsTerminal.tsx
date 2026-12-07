import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  BLOOMBERG_STYLE_NEWS_FEED,
  AIEnhancedNewsItem,
} from "@/services/aiNews";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  ExternalLink,
  Search,
  Filter,
  BarChart2,
  LineChart,
  Bot,
  Zap,
  Clock,
  Radio,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function NewsTerminal() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSentiment, setSelectedSentiment] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = [
    "All",
    "Earnings",
    "Macro",
    "Product & AI",
    "Strategic M&A",
    "Sector Shift",
  ];

  const filteredNews = useMemo(() => {
    return BLOOMBERG_STYLE_NEWS_FEED.filter((item) => {
      const matchCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchSent =
        selectedSentiment === "All" || item.sentiment === selectedSentiment;
      const matchQuery =
        !searchQuery ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.ticker.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.companyName.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSent && matchQuery;
    });
  }, [selectedCategory, selectedSentiment, searchQuery]);

  const bullishCount = BLOOMBERG_STYLE_NEWS_FEED.filter(
    (n) => n.sentiment === "Bullish"
  ).length;
  const bearishCount = BLOOMBERG_STYLE_NEWS_FEED.filter(
    (n) => n.sentiment === "Bearish"
  ).length;
  const neutralCount = BLOOMBERG_STYLE_NEWS_FEED.filter(
    (n) => n.sentiment === "Neutral"
  ).length;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      {/* Terminal Top Wire Bar */}
      <div className="border-b border-border bg-card px-4 py-2.5">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="font-bold tracking-wider uppercase text-emerald-400 flex items-center gap-1.5">
              <Radio className="h-3.5 w-3.5" />
              Bloomberg-Style AI News Wire
            </span>
            <span className="text-muted-foreground hidden sm:inline">|</span>
            <span className="text-muted-foreground hidden sm:inline">
              Personalized Multi-Asset Feeds with AI Synthesizer
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-muted-foreground">Sentiment Pulse:</span>
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-2 py-0.5 rounded-md">
              <TrendingUp className="h-3 w-3" /> {bullishCount} Bullish
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-amber-400 bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded-md">
              <Minus className="h-3 w-3" /> {neutralCount} Neutral
            </span>
            {bearishCount > 0 && (
              <span className="inline-flex items-center gap-1 font-semibold text-rose-400 bg-rose-950/40 border border-rose-800/40 px-2 py-0.5 rounded-md">
                <TrendingDown className="h-3 w-3" /> {bearishCount} Bearish
              </span>
            )}
          </div>
        </div>
      </div>

      <main className="flex-1 mx-auto max-w-7xl w-full px-4 lg:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-border">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary mb-2">
              <Sparkles className="h-3 w-3" /> Intelligent Market Synthesis
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Trade Sense <span className="gradient-text">News Terminal</span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
              Real-time company disclosures and global macroeconomic wires
              condensed by AI into executive summaries, quantified market bias,
              and strategic trader opinions.
            </p>
          </div>

          {/* Quick Search */}
          <div className="w-full md:w-72 relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ticker, news, or keywords..."
              className="pl-9 h-10 rounded-xl bg-card border-border"
            />
          </div>
        </div>

        {/* Filter Controls */}
        <div className="my-6 flex flex-wrap items-center justify-between gap-3">
          {/* Categories */}
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition ${
                  selectedCategory === cat
                    ? "gradient-primary text-white shadow-sm"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sentiment Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium">
              Filter Bias:
            </span>
            {["All", "Bullish", "Neutral", "Bearish"].map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSentiment(s)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                  selectedSentiment === s
                    ? "bg-accent border-foreground/30 text-foreground"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Feed List */}
        {filteredNews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground">
            <Radio className="h-8 w-8 mx-auto mb-2 opacity-40 animate-pulse" />
            <p className="font-semibold">No news items matched your filter.</p>
            <p className="text-xs mt-1">
              Try clearing search terms or selecting another category.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredNews.map((item) => {
              const isBull = item.sentiment === "Bullish";
              const isBear = item.sentiment === "Bearish";

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-border bg-card p-6 shadow-card hover:border-primary/40 transition flex flex-col gap-4"
                >
                  {/* Item Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-sm font-extrabold tracking-wider px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
                        {item.ticker}
                      </span>
                      <span className="text-xs text-muted-foreground font-medium">
                        {item.companyName} ({item.exchange})
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground font-medium">
                        {item.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {item.time}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        via {item.source}
                      </span>
                    </div>
                  </div>

                  {/* Headline */}
                  <h2 className="text-xl font-bold tracking-tight text-foreground hover:text-primary transition">
                    {item.title}
                  </h2>

                  {/* AI Intelligence Block */}
                  <div className="grid gap-4 md:grid-cols-12 rounded-xl border border-border/80 bg-background/60 p-4">
                    {/* Left: AI Summary Bullets (8 cols) */}
                    <div className="md:col-span-8 space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                        <Zap className="h-3.5 w-3.5" />
                        AI Executive Summary (TL;DR)
                      </div>
                      <ul className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
                        {item.aiSummary.map((bullet, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-primary font-bold">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Affected Financial Metrics */}
                      <div className="pt-2 flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] text-muted-foreground font-semibold">
                          Metrics in Focus:
                        </span>
                        {item.keyMetricsAffected.map((m) => (
                          <span
                            key={m}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-secondary/70 text-foreground border border-border"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right: AI Bias & Trader's Take (4 cols) */}
                    <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-border md:pl-4 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            AI Bias Assessment
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${
                              isBull
                                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                                : isBear
                                ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                                : "bg-amber-500/15 text-amber-400 border border-amber-500/30"
                            }`}
                          >
                            {isBull ? (
                              <TrendingUp className="h-3 w-3" />
                            ) : isBear ? (
                              <TrendingDown className="h-3 w-3" />
                            ) : (
                              <Minus className="h-3 w-3" />
                            )}
                            {item.confidence}% {item.sentiment}
                          </span>
                        </div>

                        <div className="text-[11px] text-muted-foreground mb-2">
                          Horizon:{" "}
                          <span className="font-semibold text-foreground">
                            {item.impactHorizon}
                          </span>
                        </div>

                        <div className="rounded-lg bg-card/70 border border-border/60 p-2.5 text-xs text-foreground/90 italic leading-relaxed">
                          "{item.aiOpinion}"
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/stock/${item.ticker}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-accent text-foreground transition"
                      >
                        <BarChart2 className="h-3.5 w-3.5 text-primary" />
                        V1 Fundamentals
                      </Link>

                      <Link
                        to={`/technicals?ticker=${item.ticker}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-accent text-foreground transition"
                      >
                        <LineChart className="h-3.5 w-3.5 text-emerald-400" />
                        V2 Technicals & Patterns
                      </Link>

                      <Link
                        to={`/chatbot?q=${encodeURIComponent(
                          `Explain the impact of this news on ${item.ticker}: ${item.title}`
                        )}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary transition"
                      >
                        <Bot className="h-3.5 w-3.5" />
                        Ask AI Tutor
                      </Link>
                    </div>

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                      >
                        View Wire Source <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
