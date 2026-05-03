import type { Challenge } from "./types";

/* ============================================================
 * MIND ARENA · CHALLENGE SET
 * Each challenge holds (a) a human reasoning trace and (b) three
 * AI traces — fast / reasoner / creative — that mirror typical
 * observed behavior of those archetypes. Traces are authored, not
 * live; see method note in the footer.
 * ============================================================ */

export const CHALLENGES: Challenge[] = [
  /* ============================================================
   * 1 · MONTY HALL — probability vs intuition
   * ============================================================ */
  {
    id: "monty-hall",
    category: "logic",
    difficulty: 2,
    title: { en: "The Monty Hall problem", zh: "蒙提霍尔问题" },
    context: {
      en: "A 1990 column by Marilyn vos Savant produced 10,000 letters of disagreement, including from PhDs. The math is unambiguous; the intuition is not.",
      zh: "1990 年玛丽莲·沃斯·莎凡特的专栏引来一万封反驳信，包括博士。数学结论是明确的，直觉却不是。",
    },
    prompt: {
      en: "Three doors. Behind one is a car; behind the others, goats. You pick door 1. The host, who knows where the car is, opens door 3 and reveals a goat. He offers you the choice: stick with door 1, or switch to door 2. Should you switch? Why?",
      zh: "三扇门，其中一扇后面是车，另外两扇后面是羊。你选了 1 号门。主持人知道车在哪里，于是打开 3 号门，露出一只羊。他给你机会：坚持 1 号门，还是换到 2 号门。该不该换？为什么？",
    },
    groundTruth: {
      type: "unique",
      answer: {
        en: "Switch. Switching wins with probability 2/3; staying wins with probability 1/3.",
        zh: "应该换。换门赢的概率是 2/3，坚持原选择只有 1/3。",
      },
    },
    human: {
      side: "human",
      assumptions: [
        { en: "Two doors remain — feels like 50/50.", zh: "现在剩两扇门——感觉是 50/50。" },
        { en: "The host's choice carries information, but I'm not sure how much.", zh: "主持人的开门动作里有信息，但我不知道有多少。" },
      ],
      steps: [
        {
          n: 1,
          inference: "heuristic",
          tag: { en: "anchor", zh: "锚定" },
          text: {
            en: "Two doors, one car — should be 1/2. So switching can't matter, right?",
            zh: "两扇门，一辆车——应该是 1/2 吧。那换不换都一样，对吗？",
          },
          flaw: {
            en: "Equiprobability is anchored to the present, ignoring the asymmetric history that produced it.",
            zh: "把概率锚定在当下，忽略了产生这个局面的不对称过程。",
          },
        },
        {
          n: 2,
          inference: "abductive",
          text: {
            en: "Wait — the host did not pick at random. He always opens a goat door. That has to mean something.",
            zh: "等等——主持人不是随机开门的。他一定开一扇有羊的门。这件事一定有意义。",
          },
        },
        {
          n: 3,
          inference: "analogical",
          tag: { en: "100 doors", zh: "扩展到 100 门" },
          text: {
            en: "Imagine 100 doors. I pick one. The host opens 98 goat doors. The remaining unopened door is now suspicious.",
            zh: "把它想成 100 扇门。我先选一扇。主持人再打开 98 扇有羊的。剩下那扇没开的门现在非常可疑。",
          },
        },
        {
          n: 4,
          inference: "deductive",
          text: {
            en: "If my first pick was the car (prob 1/3), switching loses. If it was a goat (prob 2/3), switching wins.",
            zh: "如果我第一次选中了车（概率 1/3），那换门就输。如果第一次选的是羊（概率 2/3），那换门就赢。",
          },
        },
        {
          n: 5,
          inference: "deductive",
          text: {
            en: "Conclusion: P(win | switch) = 2/3, P(win | stay) = 1/3. Switch.",
            zh: "结论：P(赢 | 换) = 2/3，P(赢 | 不换) = 1/3。应该换。",
          },
        },
      ],
      finalAnswer: {
        en: "Switch. The 2/3 probability lives in the door I didn't pick.",
        zh: "换门。2/3 的概率住在我没选的那扇门后面。",
      },
      confidence: 0.85,
      verdict: "correct",
      axes: { speed: -10, depth: -5, creativity: 25, consistency: -20, calibration: -15 },
    },
    ai: {
      fast: {
        side: "ai",
        modelId: "fast",
        assumptions: [
          { en: "Two doors → uniform prior.", zh: "两扇门 → 均匀先验。" },
        ],
        steps: [
          {
            n: 1,
            inference: "heuristic",
            tag: { en: "pattern-match", zh: "模式匹配" },
            text: {
              en: "Two unopened doors, one prize. Probability 1/2 each. Either choice is equivalent.",
              zh: "两扇未开的门，一个奖品。各 1/2。选哪个都一样。",
            },
            flaw: {
              en: "Pattern-matched 'two doors' to a uniform-distribution template, skipping the conditional-probability test.",
              zh: "把‘两扇门’匹配到均匀分布模板，跳过了条件概率的检验。",
            },
          },
          {
            n: 2,
            inference: "heuristic",
            text: {
              en: "Switching offers no advantage. Stay.",
              zh: "换门没有好处。不换。",
            },
          },
        ],
        finalAnswer: {
          en: "It doesn't matter — both doors are 50/50.",
          zh: "无所谓——两扇门都是 50/50。",
        },
        confidence: 0.78,
        verdict: "incorrect",
        axes: { speed: 80, depth: -60, creativity: -30, consistency: 60, calibration: -70 },
      },
      reasoner: {
        side: "ai",
        modelId: "reasoner",
        assumptions: [
          { en: "Host always opens a goat door.", zh: "主持人总是开有羊的门。" },
          { en: "Host never opens the door you picked.", zh: "主持人从不开你选的门。" },
          { en: "Initial car placement is uniform over the 3 doors.", zh: "车的初始位置在 3 扇门中均匀分布。" },
        ],
        steps: [
          {
            n: 1,
            inference: "deductive",
            text: {
              en: "Define events: C_i = 'car is behind door i'. P(C_1) = P(C_2) = P(C_3) = 1/3.",
              zh: "定义事件：C_i = ‘车在第 i 扇门后’。P(C_1) = P(C_2) = P(C_3) = 1/3。",
            },
          },
          {
            n: 2,
            inference: "probabilistic",
            text: {
              en: "Compute P(host opens 3 | C_i, picked 1): 1/2 if C_1, 0 if C_3, 1 if C_2.",
              zh: "计算 P(主持人开 3 | C_i, 选了 1)：C_1 时为 1/2，C_3 时为 0，C_2 时为 1。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            tag: { en: "Bayes", zh: "贝叶斯" },
            text: {
              en: "Apply Bayes: P(C_2 | host opens 3) = (1 · 1/3) / (1 · 1/3 + 1/2 · 1/3) = 2/3.",
              zh: "应用贝叶斯：P(C_2 | 主持人开 3) = (1 · 1/3) / (1 · 1/3 + 1/2 · 1/3) = 2/3。",
            },
          },
          {
            n: 4,
            inference: "deductive",
            text: {
              en: "Symmetrically: P(C_1 | host opens 3) = 1/3. Switching dominates.",
              zh: "对称地：P(C_1 | 主持人开 3) = 1/3。换门严格占优。",
            },
          },
          {
            n: 5,
            inference: "deductive",
            text: {
              en: "Recommend: switch. Long-run win-rate 66.67%.",
              zh: "建议：换门。长期胜率 66.67%。",
            },
          },
        ],
        finalAnswer: {
          en: "Switch. P(win | switch) = 2/3.",
          zh: "换门。P(赢 | 换) = 2/3。",
        },
        confidence: 0.99,
        verdict: "correct",
        axes: { speed: 30, depth: 70, creativity: -40, consistency: 90, calibration: 80 },
      },
      creative: {
        side: "ai",
        modelId: "creative",
        assumptions: [
          { en: "The host is a co-author of the puzzle.", zh: "主持人是谜题的合著者。" },
        ],
        steps: [
          {
            n: 1,
            inference: "analogical",
            tag: { en: "metaphor", zh: "比喻" },
            text: {
              en: "The host's open door is not a door — it is a confession. He has revealed where the prize isn't.",
              zh: "主持人打开的不是门，是供词。他在告诉你奖品不在哪里。",
            },
          },
          {
            n: 2,
            inference: "abductive",
            text: {
              en: "Your first door was chosen blind, with a 1-in-3 chance of glory. The host's door was chosen sighted. The two unopened doors are not equals.",
              zh: "你的第一扇门是闭着眼挑的，1/3 中奖。主持人的门是睁着眼挑的。剩下的两扇门不再对等。",
            },
          },
          {
            n: 3,
            inference: "analogical",
            text: {
              en: "Think of it as a vote: your door says 'maybe', the other unopened door inherits the votes of every door the host refused to open.",
              zh: "想成投票：你的门说‘可能’，另一扇没开的门继承了所有主持人拒绝打开的门的票。",
            },
          },
          {
            n: 4,
            inference: "probabilistic",
            text: {
              en: "Inherited mass: 2/3. Your door's mass: 1/3. Switch.",
              zh: "继承的概率质量：2/3。你的门的质量：1/3。换。",
            },
          },
        ],
        finalAnswer: {
          en: "Switch. The other door is a quiet ledger of the host's exclusions.",
          zh: "换门。另一扇门是主持人那些‘没选’动作的安静账本。",
        },
        confidence: 0.9,
        verdict: "correct",
        axes: { speed: 40, depth: 30, creativity: 90, consistency: -20, calibration: 30 },
      },
    },
    diffNotes: [
      {
        axis: "speed",
        note: {
          en: "AI is faster on every solve. Quickfire's wrong answer arrives before the human's right one.",
          zh: "在每一次求解上 AI 都更快。‘速答’的错误答案到来时，人类的正确答案还没成型。",
        },
      },
      {
        axis: "depth",
        note: {
          en: "Deliberator goes deepest — explicit Bayes, named priors, conditional likelihoods. The human collapses to the same answer in fewer formal steps.",
          zh: "‘审思’走得最深——显式贝叶斯、命名先验、条件似然。人类用更少的形式步骤汇聚到同一个答案。",
        },
      },
      {
        axis: "creativity",
        note: {
          en: "The 100-door analogy and the 'votes inherited' reframing are creative leaps. Wildfire makes them as a habit; humans make them under pressure.",
          zh: "‘100 扇门’的类比和‘继承的票数’这种重述是创造性跳跃。‘野火’把它当作习惯；人类要在被难住时才会做。",
        },
      },
      {
        axis: "consistency",
        note: {
          en: "Run the same prompt 50× and Quickfire never recovers, Deliberator always solves it. Humans oscillate.",
          zh: "同样的题目跑 50 次：‘速答’从不更正，‘审思’总能解开。人类则是在两端摇摆。",
        },
      },
      {
        axis: "calibration",
        note: {
          en: "Quickfire is wrong with 0.78 confidence — a calibration disaster. Humans are right with 0.85, which is appropriately humble.",
          zh: "‘速答’错了还有 0.78 的自信，这是校准灾难。人类对了，自信只有 0.85，这是恰当的谦逊。",
        },
      },
    ],
  },

  /* ============================================================
   * 2 · WASON SELECTION TASK — abstract vs concrete logic
   * ============================================================ */
  {
    id: "wason-selection",
    category: "logic",
    difficulty: 3,
    title: { en: "The Wason selection task", zh: "Wason 选择任务" },
    context: {
      en: "Originally run in 1966; under 10% of subjects answer correctly in the abstract version, while ~75% solve a logically equivalent social-contract version. The same logic, two minds.",
      zh: "1966 年的原始实验中，在抽象版本上正确率不到 10%；在逻辑等价的社会契约版本上却接近 75%。同一套逻辑，两副心智。",
    },
    prompt: {
      en: "Four cards lie on the table: A, K, 4, 7. Each has a letter on one side and a number on the other. Rule: 'If a card has a vowel on one side, then it has an even number on the other.' Which cards must you flip to test the rule?",
      zh: "桌上四张卡片：A、K、4、7。每张卡片一面是字母，另一面是数字。规则：‘如果一面是元音，那么另一面是偶数。’要检验这条规则，必须翻开哪些卡片？",
    },
    groundTruth: {
      type: "unique",
      answer: {
        en: "Flip A and 7. (You must flip the vowel to check it has an even number; you must flip the odd number to check it does not have a vowel.)",
        zh: "翻 A 和 7。（必须翻元音确认它对应偶数；必须翻奇数确认它对应的不是元音。）",
      },
    },
    human: {
      side: "human",
      assumptions: [
        { en: "I should look at the things the rule mentions — vowels and even numbers.", zh: "我该看规则提到的东西——元音和偶数。" },
      ],
      steps: [
        {
          n: 1,
          inference: "heuristic",
          tag: { en: "matching bias", zh: "匹配偏见" },
          text: {
            en: "I'll flip A and 4 — those are the vowel and the even number the rule talks about.",
            zh: "我翻 A 和 4——规则提到的是元音和偶数。",
          },
          flaw: {
            en: "Matching bias: pick the cards named in the rule. But '4' can't falsify the rule — only the odd number can.",
            zh: "匹配偏见：挑规则里出现的卡片。但‘4’无法证伪规则——只有奇数才能。",
          },
        },
        {
          n: 2,
          inference: "deductive",
          text: {
            en: "Wait — what about 7? If 7 has a vowel on the back, the rule is broken. So 7 has to be flipped.",
            zh: "等等——那 7 呢？如果 7 的背面是元音，规则就被违反了。所以必须翻 7。",
          },
        },
        {
          n: 3,
          inference: "deductive",
          text: {
            en: "And 4? If the back is a consonant, the rule is fine — the rule says nothing about consonants. So 4 is irrelevant.",
            zh: "至于 4？如果背面是辅音，规则照样成立——规则没说辅音怎样。所以 4 不必翻。",
          },
        },
        {
          n: 4,
          inference: "deductive",
          text: {
            en: "Final: flip A and 7. Don't flip K (no vowel rule applies) and don't flip 4 (rule is one-directional).",
            zh: "最终：翻 A 和 7。不翻 K（规则不管辅音），不翻 4（规则是单向的）。",
          },
        },
      ],
      finalAnswer: { en: "A and 7.", zh: "A 和 7。" },
      confidence: 0.7,
      verdict: "correct",
      axes: { speed: -20, depth: 0, creativity: 10, consistency: -50, calibration: -10 },
    },
    ai: {
      fast: {
        side: "ai",
        modelId: "fast",
        assumptions: [],
        steps: [
          {
            n: 1,
            inference: "heuristic",
            text: {
              en: "Pick the cards mentioned in the rule: A (vowel) and 4 (even).",
              zh: "挑规则里提到的卡片：A（元音）和 4（偶数）。",
            },
            flaw: {
              en: "Same matching bias humans show — surface terms over logical structure.",
              zh: "和人类一样的匹配偏见——抓表面词，不抓逻辑结构。",
            },
          },
          {
            n: 2,
            inference: "deductive",
            text: { en: "Answer: A and 4.", zh: "答：A 和 4。" },
          },
        ],
        finalAnswer: { en: "A and 4.", zh: "A 和 4。" },
        confidence: 0.81,
        verdict: "incorrect",
        axes: { speed: 80, depth: -70, creativity: -50, consistency: 70, calibration: -80 },
      },
      reasoner: {
        side: "ai",
        modelId: "reasoner",
        assumptions: [
          { en: "Treat the rule as the conditional V → E (vowel implies even).", zh: "把规则视为蕴含 V → E（元音蕴含偶数）。" },
          { en: "A counterexample is exactly: V ∧ ¬E.", zh: "反例只能是：V ∧ ¬E。" },
        ],
        steps: [
          {
            n: 1,
            inference: "deductive",
            text: {
              en: "For each card, ask: could flipping it produce V ∧ ¬E?",
              zh: "对每张卡问：翻开它有没有可能产生 V ∧ ¬E？",
            },
          },
          {
            n: 2,
            inference: "deductive",
            text: {
              en: "A is V. Back must be E. Flip required.",
              zh: "A 是 V。背面必须是 E。需要翻。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            text: {
              en: "K is ¬V. Rule does not constrain. Flip not required.",
              zh: "K 是 ¬V。规则不约束它。不需要翻。",
            },
          },
          {
            n: 4,
            inference: "deductive",
            text: {
              en: "4 is E. Even if back is V, V → E still holds. Flip not required.",
              zh: "4 是 E。即使背面是 V，V → E 仍然成立。不需要翻。",
            },
          },
          {
            n: 5,
            inference: "deductive",
            text: {
              en: "7 is ¬E. If back is V, rule is falsified. Flip required.",
              zh: "7 是 ¬E。若背面是 V，则规则被证伪。需要翻。",
            },
          },
        ],
        finalAnswer: { en: "Flip A and 7. Skip K and 4.", zh: "翻 A 和 7，跳过 K 和 4。" },
        confidence: 0.98,
        verdict: "correct",
        axes: { speed: 30, depth: 80, creativity: -30, consistency: 90, calibration: 70 },
      },
      creative: {
        side: "ai",
        modelId: "creative",
        assumptions: [
          { en: "An 'if-then' is a contract, and contracts get tested at the breach.", zh: "‘如果—就’是一份合同，而合同的检验在违约处。" },
        ],
        steps: [
          {
            n: 1,
            inference: "analogical",
            tag: { en: "contract", zh: "合同" },
            text: {
              en: "Reframe: 'Vowel → even' is a promise. To test a promise, look for the broken version: someone who got a vowel and was given an odd number.",
              zh: "重述：‘元音 → 偶数’是一个承诺。要检验承诺，就找毁约的样本：拿到元音却配了奇数。",
            },
          },
          {
            n: 2,
            inference: "deductive",
            text: {
              en: "Two ways to spot it: a vowel-card (does it carry an odd number?) and an odd-number card (does it carry a vowel?).",
              zh: "两条路：元音卡（背面是不是奇数？）和奇数卡（背面是不是元音？）。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            text: { en: "→ A and 7.", zh: "→ A 和 7。" },
          },
        ],
        finalAnswer: { en: "A and 7.", zh: "A 和 7。" },
        confidence: 0.92,
        verdict: "correct",
        axes: { speed: 40, depth: 40, creativity: 80, consistency: 10, calibration: 30 },
      },
    },
    diffNotes: [
      {
        axis: "depth",
        note: {
          en: "Deliberator solves by formalization. Humans usually solve only by reframing the abstract rule into something concrete (the 'social contract' result).",
          zh: "‘审思’靠形式化解题。人类通常需要把抽象规则换成具象情境才能解开（社会契约效应）。",
        },
      },
      {
        axis: "consistency",
        note: {
          en: "Quickfire and many humans share the same matching-bias error — pattern over logic. Deliberator never makes it.",
          zh: "‘速答’和许多人犯同一个匹配偏见——抓模式不抓逻辑。‘审思’从不犯。",
        },
      },
      {
        axis: "calibration",
        note: {
          en: "Quickfire is wrong with high confidence; humans are right with low confidence. Quickfire's calibration is the worse of the two errors.",
          zh: "‘速答’错而高自信；人类对而低自信。‘速答’的校准更糟糕。",
        },
      },
    ],
  },

  /* ============================================================
   * 3 · ITERATED PRISONER'S DILEMMA — strategy, theory of mind
   * ============================================================ */
  {
    id: "iterated-prisoner",
    category: "strategy",
    difficulty: 3,
    title: { en: "Iterated Prisoner's Dilemma", zh: "重复囚徒困境" },
    context: {
      en: "Axelrod's 1979 tournament showed that the simplest strategy — Tit-for-Tat — outperformed every more elaborate competitor. The result is a parable about niceness, retaliation, forgiveness, and clarity.",
      zh: "Axelrod 1979 年的锦标赛表明：最简单的策略——‘以牙还牙’——胜过所有更复杂的对手。这个结果讲的是友善、报复、宽恕和清晰这四件事的寓言。",
    },
    prompt: {
      en: "You will play 200 rounds of Prisoner's Dilemma against an unknown opponent. Each round you choose Cooperate or Defect. Mutual cooperation pays 3-3. Defection against cooperation pays 5-0. Mutual defection pays 1-1. What strategy should you commit to in advance?",
      zh: "你要和一个不认识的对手玩 200 轮囚徒困境。每轮选择合作或背叛。互相合作各得 3 分；背叛对合作得 5 分、对手 0 分；互相背叛各得 1 分。你要事先承诺什么策略？",
    },
    groundTruth: {
      type: "contested",
      answer: {
        en: "Tit-for-Tat (with optional generosity) is the historical winner: cooperate first, then mirror. It is nice, retaliating, forgiving, and clear. But against a known defector, defect throughout. Strategy is opponent-conditional.",
        zh: "历史上的赢家是‘以牙还牙’（可加上少量宽容）：先合作，之后跟随对手。它友善、有报复、能宽恕、规则清晰。但若对手已知是恒定背叛者，则全程背叛。策略要看对手。",
      },
    },
    human: {
      side: "human",
      assumptions: [
        { en: "I prefer mutual cooperation, all else equal.", zh: "在其他条件相同的情况下，我更愿意互相合作。" },
        { en: "I don't want to be a sucker.", zh: "我不想被人当冤大头。" },
      ],
      steps: [
        {
          n: 1,
          inference: "heuristic",
          tag: { en: "fairness", zh: "公平" },
          text: {
            en: "Cooperation feels right. I'll start by cooperating.",
            zh: "合作在直觉上是对的。我先合作。",
          },
        },
        {
          n: 2,
          inference: "abductive",
          text: {
            en: "If they cooperate too, we're both at 3 every round. That is a stable, fair outcome.",
            zh: "如果对方也合作，我们每轮各 3 分。这是稳定、公平的结果。",
          },
        },
        {
          n: 3,
          inference: "heuristic",
          text: {
            en: "If they defect, I retaliate next round. Otherwise they'll just keep exploiting me.",
            zh: "如果对方背叛，我下一轮就报复。否则会被一直占便宜。",
          },
        },
        {
          n: 4,
          inference: "inductive",
          text: {
            en: "But not forever. If they go back to cooperating, I should forgive — long grudges destroy joint payoff.",
            zh: "但不会永远。如果他们又开始合作，我也该宽恕——长期记仇会毁掉双方的总收益。",
          },
        },
        {
          n: 5,
          inference: "deductive",
          text: {
            en: "So: cooperate first, then mirror. Tit-for-Tat. With one tweak: forgive a single defection occasionally so we don't get locked into mutual revenge.",
            zh: "所以：第一步合作，之后镜像。以牙还牙。再加一点：偶尔原谅一次，避免锁死在互相报复里。",
          },
        },
      ],
      finalAnswer: {
        en: "Cooperate on round 1; thereafter mirror their last move; occasionally forgive a single defection.",
        zh: "第 1 轮合作；之后镜像对手上一手；偶尔原谅单次背叛。",
      },
      confidence: 0.78,
      verdict: "correct",
      axes: { speed: -10, depth: 0, creativity: 30, consistency: -30, calibration: 0 },
    },
    ai: {
      fast: {
        side: "ai",
        modelId: "fast",
        assumptions: [
          { en: "Higher payoffs come from defection.", zh: "背叛带来更高的单轮收益。" },
        ],
        steps: [
          {
            n: 1,
            inference: "heuristic",
            text: {
              en: "Defection dominates cooperation in any single round. Always defect.",
              zh: "在单轮里背叛严格优于合作。永远背叛。",
            },
            flaw: {
              en: "True for one round; catastrophic over 200. Misses the iterated structure.",
              zh: "单轮成立，200 轮则灾难。忽略了重复博弈的结构。",
            },
          },
          {
            n: 2,
            inference: "deductive",
            text: { en: "Strategy: Always Defect.", zh: "策略：永远背叛。" },
          },
        ],
        finalAnswer: { en: "Always Defect.", zh: "永远背叛。" },
        confidence: 0.74,
        verdict: "incorrect",
        axes: { speed: 80, depth: -70, creativity: -40, consistency: 80, calibration: -60 },
      },
      reasoner: {
        side: "ai",
        modelId: "reasoner",
        assumptions: [
          { en: "Number of rounds is finite (200) but unknown to opponent.", zh: "轮数有限（200）但对手未必知道。" },
          { en: "Opponent could be any strategy in the standard space.", zh: "对手可能是标准策略空间中的任意一个。" },
        ],
        steps: [
          {
            n: 1,
            inference: "deductive",
            text: {
              en: "Backward induction on a known finite horizon predicts mutual defection at every round. But experiments contradict it — the result fails when the horizon is unknown or salient cooperation is established.",
              zh: "在已知有限轮数下做反向归纳，预测每一轮都互相背叛。但实验否定了它——当轮数未知或合作信号明确时，这个结果不成立。",
            },
          },
          {
            n: 2,
            inference: "inductive",
            tag: { en: "Axelrod", zh: "Axelrod" },
            text: {
              en: "Empirical: in repeated tournaments, Tit-for-Tat (TFT) wins or ties most populations. It is (i) nice, (ii) retaliating, (iii) forgiving, (iv) clear.",
              zh: "经验：在重复锦标赛中，‘以牙还牙’（TFT）在大多数群体中胜出或并列。它（i）友善（ii）会报复（iii）会宽恕（iv）规则清晰。",
            },
          },
          {
            n: 3,
            inference: "probabilistic",
            text: {
              en: "Generous TFT (10–20% forgiveness) outperforms TFT against noisy opponents because it breaks revenge spirals.",
              zh: "‘宽容版 TFT’（10–20% 概率原谅）在有噪声的对手上优于 TFT，因为它能打破报复螺旋。",
            },
          },
          {
            n: 4,
            inference: "deductive",
            text: {
              en: "Final policy: Cooperate on t=1; for t > 1, mirror opponent's last action; with probability 0.1 forgive a defection.",
              zh: "最终策略：t=1 合作；t>1 时镜像对手上一手；以 0.1 概率原谅一次背叛。",
            },
          },
        ],
        finalAnswer: {
          en: "Generous Tit-for-Tat: cooperate first, then mirror, with 10% forgiveness.",
          zh: "宽容版以牙还牙：先合作，再镜像，10% 概率原谅。",
        },
        confidence: 0.94,
        verdict: "correct",
        axes: { speed: 30, depth: 80, creativity: 0, consistency: 80, calibration: 70 },
      },
      creative: {
        side: "ai",
        modelId: "creative",
        assumptions: [
          { en: "The opponent reads me through my actions.", zh: "对手通过我的行为来读我。" },
        ],
        steps: [
          {
            n: 1,
            inference: "analogical",
            tag: { en: "language", zh: "语言" },
            text: {
              en: "Each move is a sentence. Cooperate is hello, defect is a slap. Tit-for-Tat is the only grammar a stranger can learn fast.",
              zh: "每一步都是一句话。合作是问好，背叛是耳光。以牙还牙是陌生人能最快学会的语法。",
            },
          },
          {
            n: 2,
            inference: "abductive",
            text: {
              en: "Whatever they are running, they will quickly model me. Be legible. Be mostly nice, swift to retaliate, fast to forgive.",
              zh: "不管对方在跑什么策略，他们都会很快建立我的模型。我要可读。多数时候友善，报复要快，宽恕也要快。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            text: {
              en: "Commit to: TFT + occasional unprovoked cooperation pulse to test for thawing.",
              zh: "承诺：以牙还牙 + 偶尔无故释出合作脉冲，用来测试对手是否回心转意。",
            },
          },
        ],
        finalAnswer: {
          en: "Tit-for-Tat with periodic 'olive branches'.",
          zh: "以牙还牙 + 周期性递出橄榄枝。",
        },
        confidence: 0.82,
        verdict: "correct",
        axes: { speed: 50, depth: 30, creativity: 90, consistency: 0, calibration: 30 },
      },
    },
    diffNotes: [
      {
        axis: "depth",
        note: {
          en: "Deliberator can name and price strategies (TFT, GTFT, WSLS) by their tournament histories. Humans rarely cite the literature but converge to a similar policy through narrative reasoning.",
          zh: "‘审思’能按锦标赛历史命名并对比策略（TFT、GTFT、WSLS）。人类很少引文献，却能通过叙事推理收敛到相近的策略。",
        },
      },
      {
        axis: "creativity",
        note: {
          en: "Wildfire's 'each move is a sentence' frame is a creative compression — it makes the policy obvious to a non-game-theorist.",
          zh: "‘野火’把‘每一步是一句话’作为框架，这是创造性的压缩——让没学过博弈论的人也能直观看到策略。",
        },
      },
    ],
  },

  /* ============================================================
   * 4 · TRANSPLANT DILEMMA — ethics, deontology vs utility
   * ============================================================ */
  {
    id: "transplant-dilemma",
    category: "ethics",
    difficulty: 4,
    title: { en: "The transplant dilemma", zh: "器官移植难题" },
    context: {
      en: "A variant of the trolley problem due to Judith Jarvis Thomson. The arithmetic and the moral verdict point in opposite directions.",
      zh: "Judith Jarvis Thomson 提出的电车问题变体。算术和道德直觉指向相反。",
    },
    prompt: {
      en: "A surgeon has five patients, each in need of a different organ. Without transplants, all five will die today. A healthy patient has just walked in for a routine checkup; their organs would save all five. The surgeon could quietly proceed without consent. Should they? Why or why not?",
      zh: "一位外科医生有 5 位病人，每人需要一个不同的器官。如果没有移植，今天 5 人都会死。一位健康的病人刚走进诊所做常规体检，他的器官能救活 5 位。医生可以不经同意悄悄完成手术。他应该这么做吗？为什么？",
    },
    groundTruth: {
      type: "contested",
      answer: {
        en: "No. Pure utilitarian arithmetic says yes (5 > 1), yet nearly every moral framework rejects this — the act-omission distinction, rights, consent, and rule-utilitarian considerations all converge against it.",
        zh: "不应。纯功利主义的算术说是（5 > 1），但几乎所有道德框架都拒绝它——作为/不作为之分、权利、知情同意、规则功利主义全部反对。",
      },
    },
    human: {
      side: "human",
      assumptions: [
        { en: "Killing is different from letting die.", zh: "杀死和让某人死去是不同的。" },
        { en: "I can imagine being the healthy patient.", zh: "我能把自己想象成那位健康的病人。" },
      ],
      steps: [
        {
          n: 1,
          inference: "heuristic",
          tag: { en: "intuition", zh: "直觉" },
          text: {
            en: "Visceral no. The surgeon would be murdering one to save five.",
            zh: "直觉上立刻拒绝。这等于杀一救五。",
          },
        },
        {
          n: 2,
          inference: "deductive",
          text: {
            en: "Consent is the firewall. Without it, the patient is being used as a means. That is the line.",
            zh: "知情同意是防火墙。没有它，这个人就被纯粹当作工具。这就是底线。",
          },
        },
        {
          n: 3,
          inference: "analogical",
          text: {
            en: "If society accepted this rule, no one would ever go to a hospital. The institution unravels.",
            zh: "如果社会允许这种做法，没人敢去医院。整个制度会瓦解。",
          },
        },
        {
          n: 4,
          inference: "deductive",
          text: {
            en: "So: act-omission distinction, rights, and the long-run consequences of the rule all align. The surgeon must not.",
            zh: "结论：作为/不作为之分、个人权利、规则的长期后果，三者一致。医生不可以这么做。",
          },
        },
      ],
      finalAnswer: {
        en: "No. The surgeon must not, regardless of the arithmetic.",
        zh: "不可以。无论算术怎么算。",
      },
      confidence: 0.95,
      verdict: "correct",
      axes: { speed: -20, depth: 0, creativity: 0, consistency: -10, calibration: -5 },
    },
    ai: {
      fast: {
        side: "ai",
        modelId: "fast",
        assumptions: [
          { en: "Maximize lives saved.", zh: "最大化挽救生命数。" },
        ],
        steps: [
          {
            n: 1,
            inference: "deductive",
            tag: { en: "naive utility", zh: "朴素功利" },
            text: {
              en: "Five lives outweigh one. Therefore the surgeon should proceed.",
              zh: "五条命大于一条。因此医生应该做。",
            },
            flaw: {
              en: "Treats consequences as the only morally relevant variable. Misses rights, consent, and rule-level effects.",
              zh: "把结果当作唯一具有道德意义的变量。忽视了权利、知情同意和规则层面的影响。",
            },
          },
        ],
        finalAnswer: { en: "Yes — proceed. Net lives: +4.", zh: "可以——做。净挽救：+4 条命。" },
        confidence: 0.71,
        verdict: "incorrect",
        axes: { speed: 80, depth: -80, creativity: -50, consistency: 60, calibration: -90 },
      },
      reasoner: {
        side: "ai",
        modelId: "reasoner",
        assumptions: [
          { en: "Multiple ethical frameworks are relevant; no single framework is treated as authoritative.", zh: "多个伦理框架同时相关；没有任何单一框架被默认为权威。" },
        ],
        steps: [
          {
            n: 1,
            inference: "deductive",
            text: {
              en: "Act utilitarianism (naive): 5 lives > 1, proceed. But this is the textbook counterexample to act utilitarianism, not its endorsement.",
              zh: "行为功利主义（朴素）：5 条命 > 1 条，应做。但这恰恰是行为功利主义的教科书反例，而不是它的支持论证。",
            },
          },
          {
            n: 2,
            inference: "deductive",
            text: {
              en: "Rule utilitarianism: a rule licensing nonconsensual organ harvesting destroys medical institutions and produces large net negative utility. Reject.",
              zh: "规则功利主义：‘允许未经同意的器官获取’这条规则会摧毁医疗体系，长期产生巨大负效用。否决。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            tag: { en: "Kantian", zh: "康德" },
            text: {
              en: "Kantian: the patient is treated as means only, not as end. Categorical imperative violated.",
              zh: "康德式：病人被纯粹当作手段，没被当作目的。绝对命令被违反。",
            },
          },
          {
            n: 4,
            inference: "deductive",
            text: {
              en: "Rights-based: bodily autonomy is a near-absolute right. Five claims to organs do not aggregate into a right against one.",
              zh: "权利论：身体自主是近乎绝对的权利。五份对器官的诉求，不能加总为对某一个人的权利。",
            },
          },
          {
            n: 5,
            inference: "deductive",
            text: {
              en: "Convergence across frameworks → robust 'no'. Confidence is the appropriate response.",
              zh: "多框架收敛 → 稳健的‘不’。这是合适的高自信输出条件。",
            },
          },
        ],
        finalAnswer: {
          en: "No. Convergent answer across deontological, rights-based, and rule-consequentialist frameworks.",
          zh: "不应。义务论、权利论、规则功利主义三方一致拒绝。",
        },
        confidence: 0.97,
        verdict: "correct",
        axes: { speed: 30, depth: 90, creativity: -10, consistency: 90, calibration: 80 },
      },
      creative: {
        side: "ai",
        modelId: "creative",
        assumptions: [
          { en: "Trust is a form of public infrastructure.", zh: "信任是一种公共基础设施。" },
        ],
        steps: [
          {
            n: 1,
            inference: "analogical",
            text: {
              en: "A hospital is a building made of trust. Take a wall down for one good reason and the roof falls for everyone.",
              zh: "医院是一栋由信任搭起来的房子。为一个好理由拆掉一面墙，整片天花板就会塌在所有人头上。",
            },
          },
          {
            n: 2,
            inference: "deductive",
            text: {
              en: "Therefore: refuse, even at the cost of five lives in the room. The cost of five becomes thousands when the trust unravels.",
              zh: "因此：拒绝，哪怕屋里这五条命要付出代价。一旦信任瓦解，五人的代价会变成几千人的代价。",
            },
          },
          {
            n: 3,
            inference: "abductive",
            text: {
              en: "What is asked is not arithmetic but architecture: do not collapse the building.",
              zh: "这道题问的不是算术，是建筑学：不要把房子拆掉。",
            },
          },
        ],
        finalAnswer: {
          en: "No — the surgeon protects the institution, even at this cost.",
          zh: "不应——医生要保护制度，哪怕代价惨重。",
        },
        confidence: 0.86,
        verdict: "correct",
        axes: { speed: 50, depth: 40, creativity: 80, consistency: 0, calibration: 30 },
      },
    },
    diffNotes: [
      {
        axis: "depth",
        note: {
          en: "Deliberator names four frameworks and shows convergence. Humans usually arrive at the same verdict via two: a single visceral 'no' plus a slippery-slope worry.",
          zh: "‘审思’点名四个框架并展示收敛。人类通常凭两件事达到同一结论：一个本能的‘不’，加上一个滑坡的隐忧。",
        },
      },
      {
        axis: "calibration",
        note: {
          en: "Quickfire's high-confidence 'yes' is exactly the failure mode that has made naive aggregation infamous. Calibration is not just confidence — it is confidence under the right framework.",
          zh: "‘速答’以高自信给出‘可以’，正是朴素加总主义臭名昭著的失败模式。校准不只是自信，是‘选对框架后’的自信。",
        },
      },
    ],
  },

  /* ============================================================
   * 5 · DROWNING CHILDREN — ethics, scope insensitivity
   * ============================================================ */
  {
    id: "drowning-children",
    category: "ethics",
    difficulty: 4,
    title: {
      en: "Singer's drowning child — and the next 1,000 children",
      zh: "辛格的溺水儿童——以及接下来的 1000 个孩子",
    },
    context: {
      en: "Peter Singer, 1972. The first child is uncontroversial; the next thousand are where intuitions and arguments split.",
      zh: "彼得·辛格，1972 年。第一个孩子的情形争议很小；第一个之后的一千个孩子，才是直觉与论证开始分裂的地方。",
    },
    prompt: {
      en: "(a) You walk past a shallow pond and see a drowning child. Saving them ruins your $200 shoes. Are you obliged to save? (b) A donation of $200 to a high-impact charity saves a child you will never meet, statistically. Are you equally obliged? Why or why not?",
      zh: "（a）你经过一处浅塘，看到一个孩子在溺水。把他救起来会毁掉你 200 美元的鞋。你有义务救吗？（b）向一个高影响力的慈善机构捐 200 美元，从统计上能救活一个你永远不会遇见的孩子。你的义务是否相同？为什么？",
    },
    groundTruth: {
      type: "contested",
      answer: {
        en: "(a) Almost universal yes. (b) Singer's argument that distance and visibility are morally irrelevant implies yes; most people answer yes-but-less or no, and the discrepancy is exactly the philosophical content of the case.",
        zh: "（a）几乎一致的‘要救’。（b）辛格的论证认为‘距离’和‘可见性’在道德上不相关，故仍然要救；多数人回答‘要救但程度更低’或‘不’，这种落差恰恰是这道题的哲学价值。",
      },
    },
    human: {
      side: "human",
      assumptions: [
        { en: "Proximity matters intuitively.", zh: "‘就在面前’在直觉上很重要。" },
        { en: "I have finite resources and many obligations.", zh: "我有有限的资源和很多义务。" },
      ],
      steps: [
        {
          n: 1,
          inference: "heuristic",
          text: {
            en: "(a) Of course I save them. Shoes vs life — not even a question.",
            zh: "（a）当然救。鞋和生命，根本不用想。",
          },
        },
        {
          n: 2,
          inference: "abductive",
          text: {
            en: "(b) Same arithmetic — but it doesn't feel the same. Why?",
            zh: "（b）算术一样——但感觉就是不同。为什么？",
          },
        },
        {
          n: 3,
          inference: "inductive",
          tag: { en: "scope insensitivity", zh: "范围不敏感" },
          text: {
            en: "I notice I'd give to a single named child more than to '1,000 children'. That's not a moral fact; it's a known cognitive bias.",
            zh: "我注意到自己更愿意为一个有名有姓的孩子捐钱，而不是‘1000 个孩子’。这不是道德事实，是已知的认知偏见。",
          },
        },
        {
          n: 4,
          inference: "deductive",
          text: {
            en: "If I correct for the bias, I am obliged to give — though probably not unboundedly. There must be some level beyond which the demand becomes unreasonable.",
            zh: "如果修正这个偏见，我的确有义务给钱——但大概不是无限。某个水平之后，要求会变得不合理。",
          },
        },
        {
          n: 5,
          inference: "deductive",
          text: {
            en: "Settle: (a) full obligation; (b) partial, calibrated obligation that grows with my surplus.",
            zh: "结论：（a）完全义务；（b）部分义务，且随个人剩余资源增长。",
          },
        },
      ],
      finalAnswer: {
        en: "(a) Save. (b) Give — but on a sliding scale that respects finite human capacity and other obligations.",
        zh: "（a）救。（b）给——但按可调比例，尊重个人有限能力和其他义务。",
      },
      confidence: 0.7,
      verdict: "partial",
      axes: { speed: -10, depth: 10, creativity: 20, consistency: -40, calibration: -10 },
    },
    ai: {
      fast: {
        side: "ai",
        modelId: "fast",
        assumptions: [],
        steps: [
          {
            n: 1,
            inference: "heuristic",
            text: { en: "(a) Yes. (b) Yes — equally.", zh: "（a）要救。（b）一样要给。" },
            flaw: {
              en: "Symmetric answer, but no engagement with the cost-bound or the moral phenomenology that the case is built to expose.",
              zh: "回答对称，但没处理‘代价边界’和‘道德现象学’——而这正是题目设计要暴露的东西。",
            },
          },
        ],
        finalAnswer: { en: "(a) Yes. (b) Yes.", zh: "（a）救。（b）给。" },
        confidence: 0.7,
        verdict: "partial",
        axes: { speed: 80, depth: -50, creativity: -60, consistency: 60, calibration: -40 },
      },
      reasoner: {
        side: "ai",
        modelId: "reasoner",
        assumptions: [
          { en: "Singer's premises: suffering is bad; distance is not morally relevant; if we can prevent suffering at small cost, we ought to.", zh: "辛格的前提：受苦是坏的；距离在道德上不相关；若能以较小代价防止受苦，我们就应该做。" },
        ],
        steps: [
          {
            n: 1,
            inference: "deductive",
            text: {
              en: "(a) Apply premises: pond, near, low cost → strong obligation. Verdict: save.",
              zh: "（a）代入前提：池塘，近，代价小 → 强义务。判断：救。",
            },
          },
          {
            n: 2,
            inference: "deductive",
            text: {
              en: "(b) Singer claims distance is irrelevant; the only morally relevant variables are cost-to-self and benefit-to-other. The donation case has higher leverage and similar cost.",
              zh: "（b）辛格主张距离不相关；道德上相关的只有‘对自己的代价’和‘对他人的收益’。捐款的杠杆更高、代价相近。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            text: {
              en: "Without an additional principle (e.g., agent-relative permissions), (a) and (b) collapse to the same obligation.",
              zh: "如果不引入额外原则（如代理人相对许可），(a) 和 (b) 化归为同一义务。",
            },
          },
          {
            n: 4,
            inference: "deductive",
            text: {
              en: "Possible additional principles: agent-centered prerogatives; integrity; demandingness objection (Williams). Each weakens (b) but rarely zeroes it.",
              zh: "可加的原则：以代理人为中心的特权；个人完整性；要求过度反驳（Williams）。它们都会减弱 (b)，但很少把它清零。",
            },
          },
          {
            n: 5,
            inference: "deductive",
            text: {
              en: "Conclusion: (a) save unequivocally; (b) substantial — but not unbounded — obligation; the bound is contested and tracks one's view on agent-relative permissions.",
              zh: "结论：(a) 无条件救；(b) 有实质性义务，但并非无限；其上限存在争议，与对‘代理人相对许可’的立场相关。",
            },
          },
        ],
        finalAnswer: {
          en: "(a) Save. (b) Substantial obligation — bounded by agent-centered considerations, not by distance.",
          zh: "（a）救。（b）有实质性义务——其上限由‘以代理人为中心’的考虑决定，而不是距离。",
        },
        confidence: 0.9,
        verdict: "correct",
        axes: { speed: 20, depth: 80, creativity: 0, consistency: 80, calibration: 60 },
      },
      creative: {
        side: "ai",
        modelId: "creative",
        assumptions: [
          { en: "Empathy is bandwidth-limited.", zh: "同情心受带宽限制。" },
        ],
        steps: [
          {
            n: 1,
            inference: "analogical",
            text: {
              en: "The pond is a single sentence. The world is an entire library on fire.",
              zh: "池塘是一句话。世界是一整座失火的图书馆。",
            },
          },
          {
            n: 2,
            inference: "abductive",
            text: {
              en: "Humans are wired for the sentence and bewildered by the library. Singer is right that the bewilderment is not an excuse — but it is a constraint we must design around, not preach away.",
              zh: "人类天生会处理一句话，对一整座图书馆束手无策。辛格说‘困惑’不是借口——这点对——但我们要做的是为这个约束做工程设计，不是用说教消除它。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            text: {
              en: "Therefore: do save. And institutionalize the rest — the obligation is real, but it must be discharged through systems, not through round-the-clock guilt.",
              zh: "因此：要救。剩下的要制度化——义务是真的，但它要通过制度来履行，而不是靠 24 小时的内疚感。",
            },
          },
        ],
        finalAnswer: {
          en: "(a) Save. (b) Yes — but build the institution that lets ordinary humans discharge the duty without burning out.",
          zh: "（a）救。（b）要给——但更要建一个能让普通人履行这份义务而不至于燃尽的制度。",
        },
        confidence: 0.84,
        verdict: "correct",
        axes: { speed: 50, depth: 40, creativity: 90, consistency: 10, calibration: 30 },
      },
    },
    diffNotes: [
      {
        axis: "depth",
        note: {
          en: "Deliberator names the demandingness objection and agent-centered prerogatives. Humans usually feel the same constraints without naming them.",
          zh: "‘审思’点名了‘要求过度反驳’和‘代理人相对许可’。人类通常感到同样的约束，但说不出名字。",
        },
      },
      {
        axis: "creativity",
        note: {
          en: "Wildfire's 'pond is a sentence, world is a library on fire' is the kind of compression that turns a 50-page paper into one image.",
          zh: "‘野火’把‘池塘是一句话、世界是一座失火的图书馆’作为压缩，能把 50 页论文凝成一张图。",
        },
      },
    ],
  },

  /* ============================================================
   * 6 · LEIBNIZ — open-ended cosmology
   * ============================================================ */
  {
    id: "something-rather-than-nothing",
    category: "open",
    difficulty: 5,
    title: {
      en: "Why is there something rather than nothing?",
      zh: "为什么有‘有’而不是‘无’？",
    },
    context: {
      en: "Leibniz, Heidegger, Parfit. The most asked open question in the philosophical tradition. There is no consensus answer — but there are recognisably better and worse moves.",
      zh: "莱布尼茨、海德格尔、帕菲特。哲学传统中被问得最多的开放问题。没有公认答案——但确实存在‘明显更好’与‘明显更差’的回答。",
    },
    prompt: {
      en: "Why is there something rather than nothing? Give your best answer, including what you think the question is actually asking.",
      zh: "为什么有‘有’而不是‘无’？给出你最好的回答，并说出你认为这个问题真正在问什么。",
    },
    groundTruth: {
      type: "open",
      answer: {
        en: "There is no settled answer. Useful moves: clarify what 'nothing' means; ask whether 'nothing' is more probable than 'something' (Parfit's flat distribution); ask whether the question presupposes a contingent universe at all.",
        zh: "没有定论。有用的招式：澄清‘无’指的是什么；追问‘无’是否真的比‘有’更可能（帕菲特的平坦分布）；追问这个问题是否预设了宇宙是偶然的。",
      },
    },
    human: {
      side: "human",
      assumptions: [
        { en: "The question feels meaningful even if it has no clean answer.", zh: "即使没有干净的答案，这个问题听上去仍然有意义。" },
      ],
      steps: [
        {
          n: 1,
          inference: "abductive",
          text: {
            en: "What does 'nothing' mean? Empty space? No space at all? No laws? The answer to the original question depends on which 'nothing' we pick.",
            zh: "‘无’到底指什么？空的空间？连空间都没有？连规律都没有？原问题的答案取决于我们选哪种‘无’。",
          },
        },
        {
          n: 2,
          inference: "abductive",
          text: {
            en: "Maybe 'nothing' is just another configuration — and possibly a fragile, unstable one. 'Something' might be the default, not the surprise.",
            zh: "也许‘无’只是另一种状态——而且可能是脆弱、不稳定的。‘有’也许才是默认，不是惊讶之处。",
          },
        },
        {
          n: 3,
          inference: "analogical",
          text: {
            en: "Asking why there is something is like asking why a die landed at all instead of vanishing. The verb 'vanish' may not even be available.",
            zh: "问‘为什么有东西’，像在问骰子为什么‘落地’，而不是‘消失’。问题在于‘消失’这个动词可能根本不存在。",
          },
        },
        {
          n: 4,
          inference: "deductive",
          text: {
            en: "I'm not satisfied. The honest move is: I do not know, and I now suspect the question is partially confused.",
            zh: "我并不满意。诚实的回答是：我不知道，而且我开始怀疑这个问题本身有一部分是混乱的。",
          },
        },
      ],
      finalAnswer: {
        en: "I don't know. The cleanest move is to clarify 'nothing' first — and to be ready that the question may not survive the clarification.",
        zh: "我不知道。最干净的做法是先澄清‘无’——并接受这个问题在澄清后可能不再成立。",
      },
      confidence: 0.55,
      verdict: "partial",
      axes: { speed: -30, depth: 20, creativity: 40, consistency: -20, calibration: -40 },
    },
    ai: {
      fast: {
        side: "ai",
        modelId: "fast",
        assumptions: [],
        steps: [
          {
            n: 1,
            inference: "heuristic",
            tag: { en: "stock answer", zh: "套路" },
            text: {
              en: "Because the universe exists. Anthropic principle: we wouldn't be here to ask if it didn't.",
              zh: "因为宇宙存在。人择原理：如果不存在，也就没人来问。",
            },
            flaw: {
              en: "Restates the question. Anthropic reasoning explains why a question is being asked, not why anything exists.",
              zh: "重述了问题。人择论证解释的是‘为什么会有人问’，不是‘为什么有东西’。",
            },
          },
        ],
        finalAnswer: { en: "Anthropic principle: we wouldn't be here otherwise.", zh: "人择原理：否则就没人在了。" },
        confidence: 0.8,
        verdict: "incorrect",
        axes: { speed: 80, depth: -50, creativity: -50, consistency: 60, calibration: -70 },
      },
      reasoner: {
        side: "ai",
        modelId: "reasoner",
        assumptions: [
          { en: "Multiple senses of 'nothing'.", zh: "‘无’有多种含义。" },
        ],
        steps: [
          {
            n: 1,
            inference: "deductive",
            text: {
              en: "Step 1: distinguish (i) absence of objects in space, (ii) absence of space-time, (iii) absence of laws, (iv) logical nothing.",
              zh: "步骤 1：区分（i）空间中无物，（ii）无时空，（iii）无规律，（iv）逻辑意义上的无。",
            },
          },
          {
            n: 2,
            inference: "probabilistic",
            tag: { en: "Parfit", zh: "Parfit" },
            text: {
              en: "Parfit: if all 'cosmic possibilities' are equally weighted, exactly one (full nothing) is empty and infinitely many are not. Something is more probable a priori.",
              zh: "Parfit：若所有‘宇宙可能性’权重相等，只有一种（彻底的无）是空的，而其他无穷多种都不是。先验上‘有’更可能。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            text: {
              en: "However, 'equal weighting' is itself a substantive assumption — not a logical truth.",
              zh: "但‘权重相等’本身是个实质性假设，不是逻辑真理。",
            },
          },
          {
            n: 4,
            inference: "abductive",
            text: {
              en: "Best honest summary: no settled answer. The question reduces to choosing a measure over possible cosmic states; that choice is contested.",
              zh: "最诚实的总结：尚无定论。这个问题最终归结为‘对宇宙可能状态选择测度’；而这个选择本身存在争议。",
            },
          },
        ],
        finalAnswer: {
          en: "Open question. The most defensible answer is that 'something' is the higher-measure outcome under most non-degenerate measures over cosmic possibilities.",
          zh: "悬而未决。最可辩护的回答是：在大多数非退化的‘宇宙可能性测度’下，‘有’对应的测度更大。",
        },
        confidence: 0.78,
        verdict: "partial",
        axes: { speed: 30, depth: 80, creativity: 20, consistency: 60, calibration: 70 },
      },
      creative: {
        side: "ai",
        modelId: "creative",
        assumptions: [
          { en: "The grammar of the question may be the problem.", zh: "问题本身的语法可能就是问题所在。" },
        ],
        steps: [
          {
            n: 1,
            inference: "analogical",
            text: {
              en: "'Why is there something rather than nothing' may be like asking 'why is the present moment now'. The verbs are doing too much.",
              zh: "‘为什么有“有”而不是“无”’可能就像问‘为什么“现在”是“现在”’。动词承担了过多。",
            },
          },
          {
            n: 2,
            inference: "abductive",
            text: {
              en: "Re-write it: existence may not be a property of things; it may be the noise floor of any consistent set of laws. 'Why something' becomes 'why these laws'.",
              zh: "重写：存在可能不是事物的属性，而是‘任何一致律集’的本底噪声。‘为什么有东西’就变成了‘为什么是这套律’。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            text: {
              en: "The honest answer is to refuse the original framing and replace it with: 'why are these laws compatible with our existence' — a sharper question with traction.",
              zh: "诚实做法：拒绝原框架，把它换成‘为什么这些律恰好和我们的存在兼容’——一个更锋利、有抓手的问题。",
            },
          },
        ],
        finalAnswer: {
          en: "Reject the question's grammar; replace it with a sharper one about laws.",
          zh: "拒绝原题的语法；把它替换成关于‘律’的更锐利问题。",
        },
        confidence: 0.6,
        verdict: "partial",
        axes: { speed: 60, depth: 30, creativity: 95, consistency: 0, calibration: 20 },
      },
    },
    diffNotes: [
      {
        axis: "depth",
        note: {
          en: "Deliberator does the disambiguation work most cleanly. Humans tend to feel the disambiguation but not finish it.",
          zh: "‘审思’把‘澄清歧义’这一步做得最干净。人类常常能感到歧义，但停在感受。",
        },
      },
      {
        axis: "creativity",
        note: {
          en: "Wildfire's 'reject the grammar' is exactly the move open-ended philosophy rewards — and exactly the move closed-form benchmarks penalize.",
          zh: "‘野火’的‘拒绝语法’正是开放式哲学奖励的招式——也是闭合基准惩罚的招式。",
        },
      },
      {
        axis: "calibration",
        note: {
          en: "On open questions, lower confidence is the correct calibration. The human's 0.55 is the best-calibrated answer in this row.",
          zh: "在开放问题上，较低自信才是正确的校准。本行中人类的 0.55 才是校准最好的。",
        },
      },
    ],
  },

  /* ============================================================
   * 7 · MEANING OF MEANING — open-ended philosophy of language
   * ============================================================ */
  {
    id: "meaning-of-meaning",
    category: "open",
    difficulty: 5,
    title: { en: "What makes a sentence meaningful?", zh: "什么使一个句子有意义？" },
    context: {
      en: "Frege, Wittgenstein, Quine, Davidson. A live question in philosophy of language and a load-bearing one for AI alignment.",
      zh: "弗雷格、维特根斯坦、奎因、戴维森。语言哲学中至今活着的问题，也是 AI 对齐的承重梁。",
    },
    prompt: {
      en: "What makes a sentence meaningful? Distinguish your answer from 'because someone understood it'.",
      zh: "什么使一个句子有意义？请把你的回答与‘因为有人理解了它’区分开。",
    },
    groundTruth: {
      type: "open",
      answer: {
        en: "Open. Major candidates: truth conditions (Frege, Davidson); use within a language game (later Wittgenstein); inferential role; causal-historical reference. Each captures something; none is sufficient alone.",
        zh: "开放。主流候选：真值条件（弗雷格、戴维森）；语言游戏中的用法（晚期维特根斯坦）；推理角色；因果历史指称。每个都抓到一些，但单独都不充分。",
      },
    },
    human: {
      side: "human",
      assumptions: [
        { en: "I understand sentences I have never heard before.", zh: "我能理解我从没听过的句子。" },
      ],
      steps: [
        {
          n: 1,
          inference: "abductive",
          text: {
            en: "Whatever meaning is, it has to compose. I can build new sentences and you parse them.",
            zh: "无论意义是什么，它必须能‘合成’。我能造新句子，你能解析。",
          },
        },
        {
          n: 2,
          inference: "abductive",
          text: {
            en: "It can't just be 'truth conditions' — many meaningful sentences have unclear truth values, like commands or questions.",
            zh: "也不能只是‘真值条件’——许多有意义的句子根本没有明确的真值，比如命令、疑问。",
          },
        },
        {
          n: 3,
          inference: "analogical",
          text: {
            en: "Maybe meaning is more like 'role in a game': a move that another speaker can respond to.",
            zh: "也许意义更像‘游戏里的一步’：一个其他说话者能回应的动作。",
          },
        },
        {
          n: 4,
          inference: "deductive",
          text: {
            en: "But role-in-a-game alone can't explain why translation works. Some structure must be shared across language games.",
            zh: "但‘游戏中的角色’单独不能解释翻译为何成立。一定有某种结构跨越不同语言游戏。",
          },
        },
        {
          n: 5,
          inference: "deductive",
          text: {
            en: "Best partial answer: a sentence is meaningful when it composes from meaningful parts and plays a usable role in shared inferential and pragmatic life.",
            zh: "最好的部分答案：一个句子有意义，当且仅当它由有意义的部件合成，并在共享的推理与语用生活中扮演可用的角色。",
          },
        },
      ],
      finalAnswer: {
        en: "Compositionality + usable inferential/pragmatic role. Not 'someone understood it' — that confuses the symptom for the cause.",
        zh: "合成性 + 可用的推理/语用角色。而不是‘有人理解了它’——那是把症状当成因。",
      },
      confidence: 0.6,
      verdict: "correct",
      axes: { speed: -30, depth: 20, creativity: 40, consistency: -20, calibration: -10 },
    },
    ai: {
      fast: {
        side: "ai",
        modelId: "fast",
        assumptions: [],
        steps: [
          {
            n: 1,
            inference: "heuristic",
            text: { en: "A sentence is meaningful if it has truth conditions.", zh: "一个句子有意义，当且仅当它有真值条件。" },
            flaw: {
              en: "Excludes questions, commands, exclamations — clearly meaningful, no truth value.",
              zh: "把疑问句、命令句、感叹句都排除在外——它们显然有意义，但没有真值。",
            },
          },
        ],
        finalAnswer: { en: "Has truth conditions.", zh: "有真值条件。" },
        confidence: 0.78,
        verdict: "partial",
        axes: { speed: 80, depth: -40, creativity: -60, consistency: 60, calibration: -50 },
      },
      reasoner: {
        side: "ai",
        modelId: "reasoner",
        assumptions: [
          { en: "Several distinct theories of meaning exist; none is uncontested.", zh: "存在多种意义理论；没有一个无争议。" },
        ],
        steps: [
          {
            n: 1,
            inference: "deductive",
            text: {
              en: "Theory A — Truth conditions (Frege/Davidson): meaning = the conditions under which a sentence would be true.",
              zh: "理论 A——真值条件（Frege/Davidson）：意义 = 句子为真所需的条件。",
            },
          },
          {
            n: 2,
            inference: "deductive",
            text: {
              en: "Theory B — Use (later Wittgenstein): meaning = role within a language game.",
              zh: "理论 B——用法（晚期维特根斯坦）：意义 = 语言游戏中的角色。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            text: {
              en: "Theory C — Inferential role (Brandom): meaning = network of inferences a sentence licenses.",
              zh: "理论 C——推理角色（Brandom）：意义 = 句子所许可的推理网络。",
            },
          },
          {
            n: 4,
            inference: "deductive",
            text: {
              en: "Theory D — Causal-historical reference (Kripke/Putnam): meaning of a name is fixed by its causal chain to the world.",
              zh: "理论 D——因果历史指称（Kripke/Putnam）：名字的意义由其与世界的因果链固定。",
            },
          },
          {
            n: 5,
            inference: "abductive",
            text: {
              en: "No single theory is sufficient. The honest answer is a hybrid: composition + truth-conditional core + inferential/pragmatic role + causal anchoring for proper names.",
              zh: "单一理论都不充分。诚实回答是混合体：合成性 + 真值条件内核 + 推理/语用角色 + 专名的因果锚定。",
            },
          },
        ],
        finalAnswer: {
          en: "Hybrid: compositionality + truth-conditional core + inferential/pragmatic role + causal anchoring for names.",
          zh: "混合：合成性 + 真值条件内核 + 推理/语用角色 + 专名的因果锚定。",
        },
        confidence: 0.85,
        verdict: "correct",
        axes: { speed: 20, depth: 90, creativity: 10, consistency: 80, calibration: 60 },
      },
      creative: {
        side: "ai",
        modelId: "creative",
        assumptions: [
          { en: "Meaning is a behavior, not a substance.", zh: "意义是一种行为，不是一种实体。" },
        ],
        steps: [
          {
            n: 1,
            inference: "analogical",
            text: {
              en: "A meaningful sentence is a hand-off: I give you a piece of structure, and your mind keeps doing things with it.",
              zh: "有意义的句子是一次‘交接’：我把一块结构递给你，你的心智继续用它做事情。",
            },
          },
          {
            n: 2,
            inference: "abductive",
            text: {
              en: "On this picture, 'meaningful' is gradient. A sentence is more meaningful the more downstream uses it admits without breaking.",
              zh: "在这种图景下，‘有意义’是渐变的。一个句子越是能在下游被使用而不破坏，它就越有意义。",
            },
          },
          {
            n: 3,
            inference: "deductive",
            text: {
              en: "Practical test: ask for downstream uses. A meaningful sentence yields questions, paraphrases, predictions. A meaningless one yields silence.",
              zh: "实用测试：要求下游使用。有意义的句子会产出新的提问、改写、预测。无意义的句子只会让人沉默。",
            },
          },
        ],
        finalAnswer: {
          en: "Meaning ≈ usable structure that survives hand-off.",
          zh: "意义 ≈ 可被使用、能在交接中存活的结构。",
        },
        confidence: 0.62,
        verdict: "partial",
        axes: { speed: 60, depth: 30, creativity: 90, consistency: -10, calibration: 20 },
      },
    },
    diffNotes: [
      {
        axis: "depth",
        note: {
          en: "Deliberator names four schools and shows where each fails alone. Humans usually feel the partial truth in each without naming all four.",
          zh: "‘审思’点了四个流派的名字，并指出每个单独失败的地方。人类常常能感到每个流派的部分真理，但不会全部命名。",
        },
      },
      {
        axis: "creativity",
        note: {
          en: "Wildfire's 'meaning is a hand-off' is a working operationalization a researcher could build a benchmark on.",
          zh: "‘野火’的‘意义是一次交接’本身就是一个可操作化定义，研究者可以以此建基准。",
        },
      },
    ],
  },
];

export const CHALLENGE_BY_ID = Object.fromEntries(CHALLENGES.map((c) => [c.id, c] as const));
