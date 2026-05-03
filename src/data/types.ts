export type Bilingual = { en: string; zh: string };
export type Category = "logic" | "strategy" | "ethics" | "open";
export type InferenceType =
  | "deductive"
  | "inductive"
  | "abductive"
  | "probabilistic"
  | "analogical"
  | "heuristic";

export type Verdict = "correct" | "incorrect" | "partial" | "contested";

export type ReasoningStep = {
  /** 1-indexed step number */
  n: number;
  inference: InferenceType;
  text: Bilingual;
  /** Optional one-word tag rendered in mono caps, e.g. "anchor", "shortcut" */
  tag?: Bilingual;
  /** If this step is where the trace goes wrong */
  flaw?: Bilingual;
};

export type Trace = {
  side: "human" | "ai";
  /** For ai traces, which model */
  modelId?: string;
  assumptions: Bilingual[];
  steps: ReasoningStep[];
  finalAnswer: Bilingual;
  confidence: number; // 0..1
  verdict: Verdict;
  /** Speed/depth/creativity/consistency/calibration on a -100..+100 scale where +100 is "very this side" */
  axes: { speed: number; depth: number; creativity: number; consistency: number; calibration: number };
};

export type Challenge = {
  id: string;
  category: Category;
  difficulty: 1 | 2 | 3 | 4 | 5;
  title: Bilingual;
  prompt: Bilingual;
  /** A short framing that helps the user place the challenge */
  context: Bilingual;
  /** Ground truth, if any */
  groundTruth: { type: "unique" | "contested" | "open"; answer: Bilingual };
  human: Trace;
  /** Keyed by model id ("fast" | "reasoner" | "creative") */
  ai: Record<string, Trace>;
  /** Analyst notes shown in the Difference Analyzer per-challenge */
  diffNotes: { axis: keyof Trace["axes"]; note: Bilingual }[];
};

export type AIModel = {
  id: string;
  name: Bilingual;
  archetype: Bilingual;
  description: Bilingual;
  signature: Bilingual; // a one-line "fingerprint" of how this model thinks
};

export type Mistake = {
  id: string;
  side: "human" | "ai";
  name: Bilingual;
  setup: Bilingual;
  prompt: Bilingual; // what the user is asked to predict
  actual: Bilingual; // the actual failure that occurs
  lesson: Bilingual;
};

export type HybridLoop = {
  challengeId: string;
  draft: { text: Bilingual; depth: number; accuracy: number; creativity: number };
  critique: { text: Bilingual };
  revision: { text: Bilingual; depth: number; accuracy: number; creativity: number };
  delta: Bilingual;
};

export type LeaderRow = {
  id: string;
  name: Bilingual;
  type: "human" | "ai" | "hybrid";
  accuracy: number; // 0..100
  depth: number;
  originality: number;
  calibration: number;
};
