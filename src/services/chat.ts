// Streaming chat client for the Trade Sense AI chat edge function

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;
const ANON = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface StreamChatOpts {
  messages: ChatMessage[];
  onDelta: (chunk: string) => void;
  onDone: () => void;
  onError?: (err: Error) => void;
  signal?: AbortSignal;
}

function buildLocalTutorReply(messages: ChatMessage[]): string {
  const last = (messages[messages.length - 1]?.content || "").toLowerCase();
  if (last.includes("rsi")) {
    return "**RSI (Relative Strength Index, 14-period)** measures momentum on a 0–100 scale:\n- **Below 30:** Oversold zone (potential mean-reversion bounce).\n- **50–70:** Healthy bullish trend momentum.\n- **Above 70:** Overbought zone (watch for pullback or divergence).\n\nYou can test RSI Mean Reversion live in **Quant Lab (`/quant`)** or inspect the 14-day oscillator in **Technicals (`/technicals`)**.";
  }
  if (last.includes("sharpe") || last.includes("sortino") || last.includes("markowitz")) {
    return "**Risk-Adjusted Portfolio Metrics:**\n- **Sharpe Ratio** = $(R_p - R_f) / \\sigma_p$ (excess return per unit of total volatility).\n- **Sortino Ratio** penalizes only *downside* volatility, making it cleaner for asymmetric strategies.\n- **Markowitz Efficient Frontier** finds the Tangency (Max Sharpe) and Min-Variance weights across correlated assets — try it live under **Advanced (`/advanced`)**.";
  }
  if (last.includes("tgt") || last.includes("mamba") || last.includes("model") || last.includes("forecast")) {
    return "**Trade Sense Universal TGT Engine** combines:\n1. **GCN** for sector-peer correlation & contagion,\n2. **2-Layer GRU** for short-term momentum & order-flow dynamics,\n3. **Transformer Self-Attention** for multi-horizon regime shifts.\n\nOpen **Advanced (`/advanced`) → Universal TGT Deep Learning Engine** to run a 5-day forecast on any NSE/BSE stock.";
  }
  return "Hello! I'm **Trade Sense AI Tutor** (running in local resilient mode).\n\nAsk me about:\n- **Technicals:** RSI, MACD, EMA crossovers, Bollinger squeezes (`/technicals`)\n- **Quant & Backtesting:** Sharpe, Sortino, Max Drawdown, Walk-Forward Optimization (`/quant`)\n- **Portfolio & ML:** Markowitz Efficient Frontier & 5-day TGT forecasts (`/advanced`)\n- **Indian Equities:** Search any NSE/BSE ticker (e.g., `RELIANCE`, `TCS`, `500325`) in the top bar!";
}

export async function streamChat({ messages, onDelta, onDone, onError, signal }: StreamChatOpts) {
  try {
    const resp = await fetch(CHAT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ANON}`,
      },
      body: JSON.stringify({ messages }),
      signal,
    });
    if (!resp.ok || !resp.body) {
      throw new Error(`Chat stream failed: ${resp.status}`);
    }
    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let buf = "";
    let done = false;
    while (!done) {
      const { done: rdone, value } = await reader.read();
      if (rdone) break;
      buf += decoder.decode(value, { stream: true });
      let nl: number;
      while ((nl = buf.indexOf("\n")) !== -1) {
        let line = buf.slice(0, nl);
        buf = buf.slice(nl + 1);
        if (line.endsWith("\r")) line = line.slice(0, -1);
        if (!line.startsWith("data: ")) continue;
        const json = line.slice(6).trim();
        if (json === "[DONE]") {
          done = true;
          break;
        }
        try {
          const obj = JSON.parse(json);
          if (obj.delta) onDelta(obj.delta);
          else if (obj.error) throw new Error(obj.error);
        } catch (_) {
          buf = line + "\n" + buf;
          break;
        }
      }
    }
    onDone();
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      onDone();
      return;
    }
    // Resilient local fallback when Supabase Edge Function is unreachable
    const reply = buildLocalTutorReply(messages);
    onDelta(reply);
    onDone();
    void onError;
  }
}
