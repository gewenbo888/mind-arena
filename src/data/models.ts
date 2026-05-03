import type { AIModel } from "./types";

export const MODELS: AIModel[] = [
  {
    id: "fast",
    name: { en: "Quickfire", zh: "速答" },
    archetype: { en: "Fast model", zh: "快速模型" },
    description: {
      en: "Optimized for latency. Pattern-matches against the closest familiar template, answers in one shot, low chain-of-thought overhead.",
      zh: "为延迟而优化。匹配最相近的熟悉模板，一次性给出答案，几乎不展开思考链。",
    },
    signature: {
      en: "Confident first guess. Misses cases where the surface pattern lies.",
      zh: "自信地给出第一猜测。在表面模式骗人的题目上常常翻车。",
    },
  },
  {
    id: "reasoner",
    name: { en: "Deliberator", zh: "审思" },
    archetype: { en: "Reasoning model", zh: "推理模型" },
    description: {
      en: "Optimized for correctness on multi-step problems. Enumerates cases, checks intermediate work, refuses on insufficient evidence.",
      zh: "为多步问题的正确性而优化。穷举情形、复核中间结果、证据不足时拒答。",
    },
    signature: {
      en: "Careful, exhaustive, sometimes verbose. Best on closed-form problems, weakest on aesthetic judgment.",
      zh: "谨慎、详尽、有时啰嗦。在闭合解题上最强，在审美判断上最弱。",
    },
  },
  {
    id: "creative",
    name: { en: "Wildfire", zh: "野火" },
    archetype: { en: "Creative model", zh: "创造模型" },
    description: {
      en: "Optimized for surprising, divergent outputs. Higher temperature, weaker calibration, more analogies, more leaps.",
      zh: "为出乎意料的发散输出而优化。温度更高，校准更弱，更多类比，更多跳跃。",
    },
    signature: {
      en: "Sharp metaphors, occasionally brilliant — and occasionally just wrong with the same conviction.",
      zh: "犀利的比喻，偶尔出彩——偶尔错得同样坚定。",
    },
  },
];

export const MODEL_BY_ID = Object.fromEntries(MODELS.map((m) => [m.id, m] as const));
