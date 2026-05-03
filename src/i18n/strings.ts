export type Lang = "en" | "zh";

export const STRINGS = {
  meta: {
    siteName: { en: "Mind Arena", zh: "思维竞技场" },
    tagline: {
      en: "The arena of human vs AI thinking",
      zh: "人类与 AI 思维的竞技场",
    },
  },
  nav: {
    arena: { en: "Arena", zh: "竞技场" },
    decompose: { en: "Decomposition", zh: "推理拆解" },
    differ: { en: "Differences", zh: "差异分析" },
    mistakes: { en: "Mistake Lab", zh: "错误实验室" },
    hybrid: { en: "Hybrid Mode", zh: "混合思维" },
    leaderboard: { en: "Skill Map", zh: "技能图谱" },
    manifesto: { en: "Premise", zh: "前提" },
  },
  langToggle: {
    en: { en: "English", zh: "英文" },
    zh: { en: "中文", zh: "中文" },
  },
  hero: {
    eyebrow: {
      en: "Mind Arena · A Psyverse research surface",
      zh: "思维竞技场 · Psyverse 研究界面",
    },
    title1: { en: "How a", zh: "一个" },
    titleEm: { en: "mind", zh: "心智" },
    title2: { en: "thinks —", zh: "如何" },
    title3: { en: "made visible.", zh: "思考 — 被看见。" },
    sub: {
      en:
        "This is not a contest of who is smarter. It is a side-by-side dissection of two kinds of intelligence — human and artificial — solving the same problem. Every assumption, every inference, every mistake is exposed.",
      zh:
        "这里不是比谁更聪明。这是一次并排解剖：让两种智能——人类与人工智能——求解同一个问题，把每一个假设、每一步推理、每一处错误都摊开。",
    },
    cta1: { en: "Enter the arena", zh: "进入竞技场" },
    cta2: { en: "Read the premise", zh: "阅读前提" },
    statKnown: { en: "challenges", zh: "挑战" },
    statSteps: { en: "reasoning steps", zh: "推理步骤" },
    statBiases: { en: "biases & illusions", zh: "偏见与错觉" },
    statModels: { en: "AI agent profiles", zh: "AI 代理画像" },
  },
  premise: {
    eyebrow: { en: "Premise · 前提", zh: "前提 · Premise" },
    title: {
      en: "Intelligence is a process, not a verdict.",
      zh: "智能是一个过程，而不是一句结论。",
    },
    blocks: [
      {
        n: "01",
        h: { en: "Expose the work, not the answer.", zh: "暴露过程，而非答案。" },
        p: {
          en:
            "Most benchmarks score the final token. Mind Arena scores the path. We force every solver — human or model — to enumerate assumptions, intermediate steps, and the type of inference being used.",
          zh:
            "多数基准只评分最后一个 token。思维竞技场评分整条路径。我们强制每一位解题者——人类或模型——列出假设、中间步骤，以及所使用的推理类型。",
        },
      },
      {
        n: "02",
        h: { en: "Symmetry beats hierarchy.", zh: "对称比层级更有用。" },
        p: {
          en:
            "We do not crown a winner. We hold both sides to the same protocol so that real differences — speed vs depth, creativity vs consistency, bias vs overfitting — can be observed without tribal scoring.",
          zh:
            "我们不加冕赢家。我们用同一套协议约束双方，让真正的差异——速度对深度、创造力对一致性、偏见对过拟合——在不带阵营计分的前提下显现。",
        },
      },
      {
        n: "03",
        h: { en: "Mistakes are the data.", zh: "错误才是数据。" },
        p: {
          en:
            "A bias and a hallucination are not embarrassments. They are signatures of how a system models the world. The Mistake Lab treats both as primary specimens.",
          zh:
            "偏见和幻觉不是丢脸的事情。它们是一个系统如何为世界建模的指纹。错误实验室把两者都当作一手样本。",
        },
      },
      {
        n: "04",
        h: { en: "The hybrid is the destination.", zh: "混合体才是终点。" },
        p: {
          en:
            "Neither side wins on its own. Hybrid Mode shows what happens when a human draft is critiqued by a model and revised — the only loop that consistently outperforms either alone.",
          zh:
            "没有一方能单独胜出。混合思维展示了当人类草稿被模型批评并据此修改时会发生什么——这是唯一稳定优于任一方的循环。",
        },
      },
    ],
  },
  arena: {
    eyebrow: { en: "Module 01 · Thinking Arena", zh: "模块 01 · 思维竞技场" },
    title: { en: "Same problem. Two minds. Both shown working.", zh: "同一个问题，两种心智，全程公开。" },
    sub: {
      en:
        "Pick a challenge. The human pane shows a representative human reasoning trace; the AI pane shows a chosen model's chain. Both are normalized to the same protocol.",
      zh:
        "挑选一个挑战。左栏展示一段具有代表性的人类推理轨迹；右栏展示某个模型的推理链。双方使用相同的协议进行标准化。",
    },
    pickCategory: { en: "Category", zh: "类别" },
    pickChallenge: { en: "Challenge", zh: "挑战" },
    pickModel: { en: "AI agent", zh: "AI 代理" },
    runStep: { en: "Step forward", zh: "前进一步" },
    runAll: { en: "Run all steps", zh: "一次全部展开" },
    reset: { en: "Reset", zh: "重置" },
    humanSide: { en: "Human", zh: "人类" },
    aiSide: { en: "AI", zh: "AI" },
    finalAnswer: { en: "Final answer", zh: "最终答案" },
    confidence: { en: "Confidence", zh: "置信度" },
    inferenceType: { en: "Inference type", zh: "推理类型" },
    assumptions: { en: "Assumptions", zh: "假设" },
    steps: { en: "Steps", zh: "步骤" },
    correct: { en: "Correct", zh: "正确" },
    incorrect: { en: "Incorrect", zh: "错误" },
    partial: { en: "Partial", zh: "部分" },
    contested: { en: "Contested", zh: "存在争议" },
    verdict: { en: "Verdict", zh: "结论" },
    cats: {
      logic: { en: "Logic puzzles", zh: "逻辑谜题" },
      strategy: { en: "Strategic games", zh: "策略博弈" },
      ethics: { en: "Ethical dilemmas", zh: "伦理困境" },
      open: { en: "Open-ended reasoning", zh: "开放式推理" },
    },
  },
  decompose: {
    eyebrow: { en: "Module 02 · Reasoning Decomposition", zh: "模块 02 · 推理拆解" },
    title: { en: "Every solution, broken into its parts.", zh: "每一份解答，被拆解成它的零件。" },
    sub: {
      en:
        "Each step is tagged by the kind of inference it performs — deductive, inductive, abductive, probabilistic, analogical, or heuristic — and laid out as a graph.",
      zh:
        "每一步都被标注为其使用的推理类型——演绎、归纳、溯因、概率、类比或启发式——并以图谱形式展示。",
    },
    legend: { en: "Inference legend", zh: "推理图例" },
    types: {
      deductive: { en: "Deductive", zh: "演绎" },
      inductive: { en: "Inductive", zh: "归纳" },
      abductive: { en: "Abductive", zh: "溯因" },
      probabilistic: { en: "Probabilistic", zh: "概率" },
      analogical: { en: "Analogical", zh: "类比" },
      heuristic: { en: "Heuristic", zh: "启发式" },
    },
    descriptions: {
      deductive: {
        en: "From general rules to a forced conclusion. Truth-preserving.",
        zh: "从一般规则推到必然结论。保真。",
      },
      inductive: {
        en: "From observed cases to a general rule. Probability-bound.",
        zh: "从观察到的案例推到一般规则。带有概率上界。",
      },
      abductive: {
        en: "Best explanation from incomplete data. Hypothesis-forming.",
        zh: "从不完整数据中找出最佳解释。形成假设。",
      },
      probabilistic: {
        en: "Bayesian updates over uncertain evidence.",
        zh: "在不确定证据上进行贝叶斯更新。",
      },
      analogical: {
        en: "Mapping structure from a familiar domain to a new one.",
        zh: "把结构从熟悉的领域映射到新领域。",
      },
      heuristic: {
        en: "Cheap shortcut. Fast, biased, sometimes correct.",
        zh: "廉价捷径。快、有偏、有时正确。",
      },
    },
  },
  differ: {
    eyebrow: { en: "Module 03 · Cognitive Difference Analyzer", zh: "模块 03 · 认知差异分析" },
    title: { en: "Where humans and AI actually diverge.", zh: "人类与 AI 真正分叉的地方。" },
    sub: {
      en:
        "Five axes, computed per challenge: speed, depth, creativity, consistency, calibration. Differences are signed — the bar shows who leans which way.",
      zh:
        "每个挑战计算五个维度：速度、深度、创造力、一致性、校准度。差异带方向——条形显示哪一方在哪个维度更强。",
    },
    axes: {
      speed: { en: "Speed", zh: "速度" },
      depth: { en: "Depth", zh: "深度" },
      creativity: { en: "Creativity", zh: "创造力" },
      consistency: { en: "Consistency", zh: "一致性" },
      calibration: { en: "Calibration", zh: "校准度" },
    },
    where: {
      humanLeans: { en: "Human leans here", zh: "人类倾向于此" },
      aiLeans: { en: "AI leans here", zh: "AI 倾向于此" },
      tied: { en: "Roughly tied", zh: "大致相当" },
    },
    notes: {
      en: "Notes are the analyst's, not the system's. They are reasoned, not measured.",
      zh: "注解来自分析者，而非系统。它们是论证出来的，不是测出来的。",
    },
  },
  mistakes: {
    eyebrow: { en: "Module 04 · Mistake & Illusion Lab", zh: "模块 04 · 错误与错觉实验室" },
    title: { en: "Predict the failure. Then watch it happen.", zh: "先预测失败，再看它发生。" },
    sub: {
      en:
        "Each card holds a real failure mode — a human cognitive bias, or a typical AI hallucination. You guess where it will break. We then reveal where it actually breaks.",
      zh:
        "每张卡片承载一个真实的失败模式——一个人类认知偏见，或一种典型的 AI 幻觉。你先猜会在哪里出错，我们再揭示真正出错的地方。",
    },
    side: {
      human: { en: "Human bias", zh: "人类偏见" },
      ai: { en: "AI hallucination", zh: "AI 幻觉" },
    },
    actions: {
      reveal: { en: "Reveal the mistake", zh: "揭示错误" },
      hide: { en: "Hide", zh: "收起" },
    },
    sections: {
      setup: { en: "Setup", zh: "情境" },
      yourGuess: { en: "Your prediction", zh: "你的预测" },
      actual: { en: "What actually happens", zh: "实际发生" },
      lesson: { en: "Lesson", zh: "结论" },
    },
  },
  hybrid: {
    eyebrow: { en: "Module 05 · Hybrid Thinking Mode", zh: "模块 05 · 混合思维模式" },
    title: { en: "Human draft. Model critique. Human revision.", zh: "人类草稿，模型批评，人类修改。" },
    sub: {
      en:
        "The most reliable thinking process we have is neither solo human nor solo AI. It is a loop: draft → critique → revise. We trace the loop on real problems and show how the answer hardens.",
      zh:
        "我们手头最可靠的思考流程，既不是纯人类，也不是纯 AI。它是一个循环：起草 → 批评 → 修订。我们在真实问题上追踪这个循环，展示答案如何被打磨。",
    },
    stages: {
      draft: { en: "01 · Human draft", zh: "01 · 人类草稿" },
      critique: { en: "02 · AI critique", zh: "02 · AI 批评" },
      revise: { en: "03 · Human revision", zh: "03 · 人类修订" },
      delta: { en: "Δ Improvement", zh: "Δ 改进" },
    },
    notes: {
      en:
        "Compared to solo human and solo AI on the same problems, the loop tends to add depth without losing creativity. It is also slower. Tradeoffs are real.",
      zh:
        "在同样的问题上，与纯人类和纯 AI 相比，这个循环倾向于在不丢失创造力的情况下增加深度。它也更慢。代价是真实的。",
    },
  },
  leaders: {
    eyebrow: { en: "Module 06 · Skill Map", zh: "模块 06 · 技能图谱" },
    title: { en: "A radar across reasoning quality.", zh: "横跨推理质量的雷达。" },
    sub: {
      en:
        "Aggregated across the challenge set: representative human, three AI agents, and the hybrid loop. Drag-rank by any single axis or read the radar gestalt.",
      zh:
        "在整个挑战集合上聚合：一位代表性人类、三种 AI 代理，以及混合循环。可按任意维度排序，或直接读取雷达整体形状。",
    },
    cols: {
      agent: { en: "Agent", zh: "代理" },
      type: { en: "Type", zh: "类型" },
      accuracy: { en: "Accuracy", zh: "准确率" },
      depth: { en: "Depth", zh: "深度" },
      original: { en: "Originality", zh: "原创性" },
      cal: { en: "Calibration", zh: "校准" },
      total: { en: "Composite", zh: "综合" },
    },
    sortBy: { en: "Sort by", zh: "排序依据" },
  },
  footer: {
    line1: {
      en:
        "Mind Arena is part of the Psyverse — a portfolio of small, sharp, single-idea sites by Gewenbo.",
      zh:
        "思维竞技场是 Psyverse 的一部分——由 Gewenbo 制作的、聚焦单一想法的小而精的站点合集。",
    },
    portfolio: { en: "Psyverse portfolio", zh: "Psyverse 作品集" },
    contact: { en: "Contact", zh: "联系" },
    method: { en: "Method note", zh: "方法说明" },
    methodText: {
      en:
        "Reasoning traces are authored, not live. They are designed as faithful, representative samples — patterned after observed behavior of the named agents — so that the differences shown are the kind that recur, not artifacts of a single API call.",
      zh:
        "推理轨迹是事先写好的，并非实时生成。它们被设计为忠实、有代表性的样本——按所标注代理的观察行为模式编排——以便所展现的差异是反复出现的那种，而不是某一次 API 调用的偶然产物。",
    },
  },
} as const;

export type StringKey =
  | { kind: "leaf"; en: string; zh: string }
  | undefined;

export function pick<T extends { en: string; zh: string }>(node: T, lang: Lang): string {
  return node[lang];
}
