import type { LeaderRow } from "./types";

export const LEADERBOARD: LeaderRow[] = [
  {
    id: "human",
    name: { en: "Human (representative)", zh: "代表性人类" },
    type: "human",
    accuracy: 71,
    depth: 64,
    originality: 78,
    calibration: 72,
  },
  {
    id: "fast",
    name: { en: "Quickfire", zh: "速答" },
    type: "ai",
    accuracy: 52,
    depth: 28,
    originality: 30,
    calibration: 36,
  },
  {
    id: "reasoner",
    name: { en: "Deliberator", zh: "审思" },
    type: "ai",
    accuracy: 88,
    depth: 92,
    originality: 50,
    calibration: 86,
  },
  {
    id: "creative",
    name: { en: "Wildfire", zh: "野火" },
    type: "ai",
    accuracy: 70,
    depth: 60,
    originality: 94,
    calibration: 58,
  },
  {
    id: "hybrid",
    name: { en: "Hybrid loop", zh: "混合循环" },
    type: "hybrid",
    accuracy: 92,
    depth: 88,
    originality: 86,
    calibration: 84,
  },
];
