export interface AIEnhancedNewsItem {
  id: string;
  ticker: string;
  companyName: string;
  exchange: "NSE" | "BSE" | "NASDAQ" | "NYSE";
  title: string;
  source: string;
  time: string;
  category: "Earnings" | "Macro" | "Strategic M&A" | "Product & AI" | "Regulatory" | "Sector Shift";
  sentiment: "Bullish" | "Bearish" | "Neutral";
  confidence: number; // e.g. 88
  impactHorizon: "Short-term (1-3 days)" | "Medium-term (1-3 months)" | "Structural (6-12m)";
  aiSummary: string[];
  aiOpinion: string;
  keyMetricsAffected: string[];
  url?: string;
}

export const BLOOMBERG_STYLE_NEWS_FEED: AIEnhancedNewsItem[] = [
  {
    id: "news-rel-01",
    ticker: "RELIANCE",
    companyName: "Reliance Industries Ltd",
    exchange: "NSE",
    title: "Reliance Retail Expands Omnichannel AI Supply Chain; Jio Platforms Reports 14% ARPU Surge",
    source: "Bloomberg Terminal Wire",
    time: "18m ago",
    category: "Earnings",
    sentiment: "Bullish",
    confidence: 89,
    impactHorizon: "Structural (6-12m)",
    aiSummary: [
      "Jio telecom ARPU (Average Revenue Per User) rose to ₹185.3, signaling successful 5G monetization across subscriber tiers.",
      "Retail footprint crossed 19,000 stores with inventory turn speed improving 22% via real-time logistics automation.",
      "Net debt-to-equity remains below 0.35x, with oil-to-chemical (O2C) refining margins stabilizing at $9.2/barrel.",
    ],
    aiOpinion:
      "Market sentiment is significantly underpricing the long-term margin leverage from telecom tariff hikes and retail warehousing automation. While Capex in green energy is elevated, free cash flow generation from consumer businesses provides a strong valuation floor around ₹2,850.",
    keyMetricsAffected: ["ARPU", "Operating Margin", "Debt-to-Equity"],
    url: "https://finance.yahoo.com/quote/RELIANCE.NS",
  },
  {
    id: "news-hdfc-02",
    ticker: "HDFCBANK",
    companyName: "HDFC Bank",
    exchange: "NSE",
    title: "HDFC Bank Deposit Mobilization Outpaces System Growth; Net Interest Margin Stabilizes at 3.52%",
    source: "Financial Express Wire",
    time: "42m ago",
    category: "Sector Shift",
    sentiment: "Bullish",
    confidence: 84,
    impactHorizon: "Medium-term (1-3 months)",
    aiSummary: [
      "Deposit growth surged 16.5% YoY, outperforming broader Indian banking system growth of 11.2%.",
      "Gross NPA ratio improved 4 bps to 1.28%, demonstrating resilient corporate and retail credit quality.",
      "Loan-to-Deposit Ratio (LDR) reduced to 99.4%, successfully progressing toward management's normalized comfort zone.",
    ],
    aiOpinion:
      "The post-merger liquidity overhang is fading faster than consensus expected. As high-cost liabilities are replaced with low-cost retail CASA deposits, Return on Assets (RoA) should rebound toward 1.95-2.0%, presenting an attractive accumulation setup near historical P/B troughs.",
    keyMetricsAffected: ["NIM", "Gross NPA", "Loan-to-Deposit Ratio"],
    url: "https://finance.yahoo.com/quote/HDFCBANK.NS",
  },
  {
    id: "news-tcs-03",
    ticker: "TCS",
    companyName: "Tata Consultancy Services",
    exchange: "NSE",
    title: "TCS Secures $1.8B Multi-Year Enterprise AI & Cloud Migration Deal with European Conglomerate",
    source: "Reuters Markets",
    time: "1h ago",
    category: "Product & AI",
    sentiment: "Bullish",
    confidence: 82,
    impactHorizon: "Structural (6-12m)",
    aiSummary: [
      "Secured massive 7-year $1.8B digital transformation deal integrating generative AI agents into enterprise workflows.",
      "Total Contract Value (TCV) for the quarter crosses $10.2B, easing client discretionary spending slowdown concerns.",
      "Attrition drops to 12.1%, easing wage cost pressures and supporting 25%+ operating margin target.",
    ],
    aiOpinion:
      "This mega-deal win acts as clear empirical proof that enterprise clients are transitioning from exploratory AI POCs into large-scale production deployments. TCS remains the benchmark tier-1 defensive play with unmatched execution consistency.",
    keyMetricsAffected: ["Order Book TCV", "EBIT Margin", "Free Cash Flow"],
    url: "https://finance.yahoo.com/quote/TCS.NS",
  },
  {
    id: "news-nvda-04",
    ticker: "NVDA",
    companyName: "NVIDIA Corporation",
    exchange: "NASDAQ",
    title: "NVIDIA Next-Gen Architecture Enters High-Volume Rack Scale Deployment; Hyperscaler Demand Accelerates",
    source: "Bloomberg Terminal Wire",
    time: "2h ago",
    category: "Product & AI",
    sentiment: "Bullish",
    confidence: 91,
    impactHorizon: "Structural (6-12m)",
    aiSummary: [
      "Blackwell and Rubin roadmap production yields exceed expectations across TSMC 3nm packaging nodes.",
      "Cloud hyperscalers (Microsoft, Meta, Google, Amazon) commit 20%+ Capex increases dedicated to AI accelerated compute clusters.",
      "Networking division (InfiniBand & Spectrum-X Ethernet) hits $3.8B quarterly run-rate, expanding NVIDIA's software/silicon moat.",
    ],
    aiOpinion:
      "Bears anticipating a 'cyclical pause' in AI datacenter spending continue to be proven wrong. NVIDIA's transition from discrete GPUs to complete liquid-cooled rack systems expands blended gross margins above 74%, justifying premium multiples.",
    keyMetricsAffected: ["Datacenter Revenue", "Gross Margin", "Forward EPS"],
    url: "https://finance.yahoo.com/quote/NVDA",
  },
  {
    id: "news-infy-05",
    ticker: "INFY",
    companyName: "Infosys Limited",
    exchange: "NSE",
    title: "Infosys Reaffirms Full-Year Revenue Guidance at 3.75-4.50% Constant Currency; BFSI Vertical Stabilizing",
    source: "Mint Market Intelligence",
    time: "3h ago",
    category: "Earnings",
    sentiment: "Neutral",
    confidence: 76,
    impactHorizon: "Short-term (1-3 days)",
    aiSummary: [
      "Quarterly revenue grew 2.1% QoQ in constant currency terms, led by manufacturing and retail sectors.",
      "Banking & Financial Services (BFSI) pipeline shows stabilization in North America, though decision cycles remain elongated.",
      "Announced ₹21 per share interim dividend with cash balance of ₹34,500 Cr.",
    ],
    aiOpinion:
      "A steady, unexciting print. Infosys is weathering the macroeconomic slowdown adequately, but without an explosive acceleration in discretionary digital projects, upside remains rangebound between ₹1,820 and ₹1,980.",
    keyMetricsAffected: ["CC Revenue Growth", "Dividend Yield", "Operating Cash Flow"],
    url: "https://finance.yahoo.com/quote/INFY.NS",
  },
  {
    id: "news-aapl-06",
    ticker: "AAPL",
    companyName: "Apple Inc",
    exchange: "NASDAQ",
    title: "Apple Services Revenue Hits All-Time High; Installed Base Surpasses 2.2 Billion Active Devices",
    source: "Wall Street Journal",
    time: "4h ago",
    category: "Earnings",
    sentiment: "Bullish",
    confidence: 85,
    impactHorizon: "Structural (6-12m)",
    aiSummary: [
      "Services revenue reached $24.2B with high gross margins of 74.2%, buffering cyclical hardware replacement cycles.",
      "Apple Intelligence rollouts across multilingual regions trigger uptick in iPhone Pro upgrade cycles.",
      "Announced expansion of local supply chain manufacturing in India, targeting 25% of global iPhone production by 2027.",
    ],
    aiOpinion:
      "The market frequently undervalues Apple's annuity-like Services cash machine. With paid subscriptions exceeding 1 billion and high margins, free cash flow return on equity remains unparalleled in mega-cap tech.",
    keyMetricsAffected: ["Services Gross Margin", "Active Installed Base", "Share Buyback Yield"],
    url: "https://finance.yahoo.com/quote/AAPL",
  },
  {
    id: "news-tatamotors-07",
    ticker: "TATAMOTORS",
    companyName: "Tata Motors Limited",
    exchange: "NSE",
    title: "Tata Motors Demerger Receives NCLT Green Light; JLR Order Bank Remains Above 145,000 Units",
    source: "Economic Times",
    time: "5h ago",
    category: "Strategic M&A",
    sentiment: "Bullish",
    confidence: 87,
    impactHorizon: "Medium-term (1-3 months)",
    aiSummary: [
      "Demerger into two listed entities — Commercial Vehicles (CV) and Passenger Vehicles (PV + EV + JLR) — enters final stages.",
      "JLR's Range Rover and Defender continue to command 65%+ of order mix, boosting average selling price (ASP).",
      "Net automotive debt reduced to zero, marking the strongest balance sheet position in two decades.",
    ],
    aiOpinion:
      "The pure-play demerger will unlock significant sum-of-the-parts (SOTP) valuation upside. Once separated, the Passenger Vehicle & JLR entity can be re-rated on luxury EV multiples rather than blended truck/bus multiples.",
    keyMetricsAffected: ["Net Auto Debt", "JLR EBIT Margin", "SOTP Valuation"],
    url: "https://finance.yahoo.com/quote/TATAMOTORS.NS",
  },
  {
    id: "news-macro-08",
    ticker: "NIFTY",
    companyName: "Benchmark Macro & RBI Policy",
    exchange: "NSE",
    title: "RBI Monetary Policy Committee Maintains Pro-Growth Liquidity Stance; Inflation Path Anchored at 4.2%",
    source: "Central Banking Wire",
    time: "6h ago",
    category: "Macro",
    sentiment: "Neutral",
    confidence: 80,
    impactHorizon: "Medium-term (1-3 months)",
    aiSummary: [
      "Repo rate left unchanged with supportive stance toward domestic capex and manufacturing investment.",
      "Foreign Portfolio Investors (FPI) recorded net buying of ₹4,200 Cr in equity cash segments.",
      "Domestic Institutional Investors (DII) monthly SIP inflows reach record ₹24,000+ Cr, providing robust structural liquidity.",
    ],
    aiOpinion:
      "Record retail SIP inflows continue to insulate Indian equities from global dollar spikes. Dips in high-quality financial and capital goods stocks represent low-risk accumulation opportunities.",
    keyMetricsAffected: ["Sovereign Yield Curve", "FPI Flows", "Market P/E Multiple"],
    url: "https://finance.yahoo.com/quote/%5ENSEI",
  },
];
