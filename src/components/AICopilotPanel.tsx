import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Bot,
  X,
  Send,
  Loader2,
  Eye,
  EyeOff,
  RotateCcw,
  Wrench,
  Maximize2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCopilot } from "@/contexts/CopilotContext";
import type { ExecutedToolCall } from "@/services/aiTools";

interface CopilotMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
  toolCalls?: ExecutedToolCall[];
}

export function AICopilotPanel() {
  const {
    isOpen,
    setOpen,
    researchContext,
    shareContext,
    setShareContext,
    pendingPrompt,
    clearPendingPrompt,
  } = useCopilot();

  const [messages, setMessages] = useState<CopilotMsg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showCtxDetails, setShowCtxDetails] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean || loading) return;
    const userMsg: CopilotMsg = { id: `u-${Date.now()}`, role: "user", content: clean };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);
    try {
      const resp = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          researchContext: shareContext ? researchContext : null,
        }),
      });
      const data = (await resp.json()) as {
        answer?: string;
        toolCalls?: ExecutedToolCall[];
        error?: string;
      };
      if (!resp.ok || data.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: `**AI Provider Error:** ${data.error || `HTTP ${resp.status}`}`,
          },
        ]);
        return;
      }
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.answer || "",
          toolCalls: data.toolCalls,
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: `**Connection Error:** ${err instanceof Error ? err.message : "Unable to reach /api/chat"}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && pendingPrompt) {
      const q = pendingPrompt;
      clearPendingPrompt();
      void sendMessage(q);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, pendingPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (!isOpen) return null;

  const suggestions = [
    researchContext.symbol
      ? `Analyze ${researchContext.symbol} technicals & price`
      : "Compare TCS and INFY",
    researchContext.strategy
      ? "Why did my strategy underperform?"
      : "Run 10/50 EMA strategy on RELIANCE",
    "What is the difference between Sharpe and Sortino?",
  ];

  return (
    <aside className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[400px] flex-col border-l border-border bg-card shadow-2xl">
      {/* Header */}
      <div className="flex h-12 items-center justify-between border-b border-border px-4">
        <div className="flex items-center gap-2">
          <Bot className="h-4 w-4 text-primary" />
          <span className="text-sm font-semibold">Barter AI Copilot</span>
        </div>
        <div className="flex items-center gap-1">
          <Link
            to="/chatbot"
            onClick={() => setOpen(false)}
            className="rounded p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
            title="Open full-screen AI workspace"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => setMessages([])}
            className="rounded p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
            title="Clear conversation"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
          <button
            onClick={() => setOpen(false)}
            className="rounded p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Close AI Copilot"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Shared Context Bar */}
      <div className="border-b border-border bg-muted/40 px-4 py-2 text-xs">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowCtxDetails((v) => !v)}
            className="font-mono text-[11px] text-muted-foreground hover:text-foreground"
          >
            Context: <span className="text-foreground font-medium">{researchContext.module}</span>
            {researchContext.symbol ? ` · ${researchContext.symbol}` : ""}
          </button>
          <button
            onClick={() => setShareContext(!shareContext)}
            className="inline-flex items-center gap-1 rounded border border-border px-2 py-0.5 text-[11px] text-muted-foreground hover:text-foreground"
            title="Toggle sharing active workspace context"
          >
            {shareContext ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            {shareContext ? "Shared" : "Isolated"}
          </button>
        </div>
        {showCtxDetails && (
          <pre className="mt-2 max-h-28 overflow-auto rounded bg-background p-2 font-mono text-[10px] text-muted-foreground border border-border">
            {JSON.stringify(researchContext, null, 2)}
          </pre>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="space-y-3 pt-2">
            <p className="text-xs text-muted-foreground leading-relaxed">
              Context-aware research assistant with live market quote, indicator, comparison, and backtest tool execution.
            </p>
            <div className="space-y-1.5">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => void sendMessage(s)}
                  className="block w-full rounded border border-border bg-background px-3 py-2 text-left text-xs text-foreground hover:bg-accent transition"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}>
            {m.toolCalls && m.toolCalls.length > 0 && (
              <div className="mb-1.5 flex flex-wrap gap-1">
                {m.toolCalls.map((tc, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1 rounded border border-border bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                    title={`${tc.timestamp}: ${tc.summary}`}
                  >
                    <Wrench className="h-2.5 w-2.5" />
                    {tc.name}
                  </span>
                ))}
              </div>
            )}
            <div
              className={`max-w-[92%] rounded-md px-3 py-2 text-xs leading-relaxed ${
                m.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground prose prose-xs dark:prose-invert max-w-none"
              }`}
            >
              {m.role === "user" ? (
                m.content
              ) : (
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Executing tools &amp; analyzing...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage(input);
        }}
        className="border-t border-border p-3 flex items-center gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Barter AI or run a backtest..."
          className="flex-1 rounded border border-border bg-background px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-primary"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded bg-primary p-2 text-primary-foreground disabled:opacity-40"
          aria-label="Send message"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </aside>
  );
}
