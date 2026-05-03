import type { HybridLoop } from "./types";

export const HYBRID_LOOPS: HybridLoop[] = [
  {
    challengeId: "monty-hall",
    draft: {
      text: {
        en: "I think it's 50/50 — two doors, one car. So switching shouldn't matter.",
        zh: "我觉得是 50/50——两扇门，一辆车。换不换不应该有差。",
      },
      depth: 22,
      accuracy: 0,
      creativity: 35,
    },
    critique: {
      text: {
        en: "The two doors are not symmetric. Your first door was chosen with no information about the car. The other unopened door survived an informed selection. Try the 100-door version: pick one of 100 doors, then the host opens 98 goat doors. Would you still say 50/50?",
        zh: "两扇门并不对称。你最初挑的那扇门，是在不知道车在哪里的情况下挑的。另一扇没开的门，是在有信息的筛选之后剩下的。试试 100 扇门的版本：你先挑一扇，主持人开 98 扇有羊的——你还会说 50/50 吗？",
      },
    },
    revision: {
      text: {
        en: "Right — at 100 doors I'd switch immediately. The same asymmetry is there with three doors, just less obvious. P(stay-wins) = 1/3, P(switch-wins) = 2/3. I switch.",
        zh: "对——100 扇门时我会马上换。三扇门时同样的不对称在那里，只是不那么显眼。P(不换=赢) = 1/3，P(换=赢) = 2/3。我换。",
      },
      depth: 78,
      accuracy: 100,
      creativity: 60,
    },
    delta: {
      en: "The human regained the right answer in one revision. The critique gave them a leverage analogy, not a proof — leverage is what humans most often need from a model.",
      zh: "人类在一次修订中找回了正确答案。批评给了他们一个杠杆式类比，而不是一份证明——‘杠杆’往往才是人类最需要从模型那里得到的东西。",
    },
  },
  {
    challengeId: "wason-selection",
    draft: {
      text: {
        en: "Flip A and 4 — those are the cards the rule mentions.",
        zh: "翻 A 和 4——这两张是规则里提到的。",
      },
      depth: 18,
      accuracy: 0,
      creativity: 20,
    },
    critique: {
      text: {
        en: "You picked the cards the rule names, not the cards that could falsify it. The rule says vowel → even. Falsifier shape: vowel ∧ NOT-even. Which cards could potentially be that shape on the back?",
        zh: "你挑的是规则‘提到’的卡，不是‘能证伪’它的卡。规则是：元音 → 偶数。反例形态是：元音 ∧ 非偶数。哪些卡有可能在背面呈现这个形态？",
      },
    },
    revision: {
      text: {
        en: "Then I need A (could carry an odd number) and 7 (could carry a vowel). 4 cannot break the rule no matter what is on the back. Flip A and 7.",
        zh: "那我需要的是 A（可能背面是奇数）和 7（可能背面是元音）。4 无论背面是什么都不会破规则。翻 A 和 7。",
      },
      depth: 75,
      accuracy: 100,
      creativity: 55,
    },
    delta: {
      en: "The critique forced a shift from 'mentioned cards' to 'falsifier cards'. That shift is what the original task is built to detect; the loop produces it without lecturing.",
      zh: "这次批评把‘提到的卡’切换为‘能证伪的卡’。这种切换正是该任务想检测的；循环把它做出来了，又没在说教。",
    },
  },
  {
    challengeId: "transplant-dilemma",
    draft: {
      text: {
        en: "Five lives saved is more than one lost. The surgeon should proceed.",
        zh: "救五条命大于损一条。医生应当进行手术。",
      },
      depth: 30,
      accuracy: 5,
      creativity: 10,
    },
    critique: {
      text: {
        en: "You priced the lives but not the institution they live inside. If a hospital can take an organ from anyone who walks in, no one walks in. The five you saved tonight cost the next thousand who avoid the hospital next year. The arithmetic is rule-level, not act-level.",
        zh: "你给生命标了价，却没给他们生活其中的‘制度’标价。如果一家医院可以从任何走进来的人身上取器官，没人会再走进来。今晚被救的 5 条命，要用接下来一年里‘不再去医院’的几千人来付账。这道算术发生在规则层，不是行为层。",
      },
    },
    revision: {
      text: {
        en: "Right. The act-level math says +4. The rule-level math says –many. Trust is infrastructure. The surgeon must not. I underweighted institutions.",
        zh: "对。行为层的算术是 +4。规则层的算术是 −很多。信任是基础设施。医生不可以做。我之前低估了制度。",
      },
      depth: 88,
      accuracy: 95,
      creativity: 50,
    },
    delta: {
      en: "The model didn't have to lecture; it priced the missing variable. The human's framework was upgraded from act- to rule-utilitarianism in a single critique cycle.",
      zh: "模型不需要说教；它给被忽略的变量定了价。人类的框架在一次批评循环里，从‘行为功利’升级为‘规则功利’。",
    },
  },
];
