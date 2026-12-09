import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export interface ResearchContextState {
  module: string;
  symbol?: string;
  exchange?: string;
  timeframe?: string;
  comparisonSymbols?: string[];
  strategy?: {
    type: string;
    fastPeriod: number;
    slowPeriod: number;
    stopLossPct: number;
    takeProfitPct: number;
    cagrPct?: number;
    sharpeRatio?: number;
    maxDrawdownPct?: number;
    totalTrades?: number;
    benchmarkReturnPct?: number;
    totalReturnPct?: number;
  };
}

interface CopilotContextValue {
  isOpen: boolean;
  setOpen: (v: boolean) => void;
  toggle: () => void;
  researchContext: ResearchContextState;
  setResearchContext: (ctx: Partial<ResearchContextState>) => void;
  shareContext: boolean;
  setShareContext: (v: boolean) => void;
  pendingPrompt: string | null;
  askCopilot: (prompt: string) => void;
  clearPendingPrompt: () => void;
}

const CopilotContext = createContext<CopilotContextValue | undefined>(undefined);

export function CopilotProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [shareContext, setShareContext] = useState(true);
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null);
  const [researchContext, setResearchContextState] = useState<ResearchContextState>({
    module: "Market Overview",
  });

  const setResearchContext = useCallback((ctx: Partial<ResearchContextState>) => {
    setResearchContextState((prev) => ({ ...prev, ...ctx }));
  }, []);

  const toggle = useCallback(() => setOpen((v) => !v), []);

  const askCopilot = useCallback((prompt: string) => {
    setPendingPrompt(prompt);
    setOpen(true);
  }, []);

  const clearPendingPrompt = useCallback(() => setPendingPrompt(null), []);

  return (
    <CopilotContext.Provider
      value={{
        isOpen,
        setOpen,
        toggle,
        researchContext,
        setResearchContext,
        shareContext,
        setShareContext,
        pendingPrompt,
        askCopilot,
        clearPendingPrompt,
      }}
    >
      {children}
    </CopilotContext.Provider>
  );
}

export function useCopilot() {
  const ctx = useContext(CopilotContext);
  if (!ctx) throw new Error("useCopilot must be used within CopilotProvider");
  return ctx;
}
