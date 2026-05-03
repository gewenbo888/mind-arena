"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

type ArenaState = {
  selectedChallengeId: string | null;
  selectedModelId: string;
  revealedSteps: number;
  pickChallenge: (id: string) => void;
  pickModel: (id: string) => void;
  setRevealedSteps: (n: number) => void;
  reset: () => void;
};

const Ctx = createContext<ArenaState | null>(null);

export function ArenaStateProvider({ children }: { children: React.ReactNode }) {
  const [selectedChallengeId, setSelected] = useState<string | null>("monty-hall");
  const [selectedModelId, setModel] = useState<string>("reasoner");
  const [revealedSteps, setRevealedSteps] = useState(0);

  const pickChallenge = useCallback((id: string) => {
    setSelected(id);
    setRevealedSteps(0);
  }, []);
  const pickModel = useCallback((id: string) => {
    setModel(id);
    setRevealedSteps(0);
  }, []);
  const reset = useCallback(() => setRevealedSteps(0), []);

  const value = useMemo(
    () => ({ selectedChallengeId, selectedModelId, revealedSteps, pickChallenge, pickModel, setRevealedSteps, reset }),
    [selectedChallengeId, selectedModelId, revealedSteps, pickChallenge, pickModel, reset],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useArena(): ArenaState {
  const c = useContext(Ctx);
  if (!c) throw new Error("useArena must be used inside <ArenaStateProvider>");
  return c;
}
