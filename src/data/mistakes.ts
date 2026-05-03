import type { Mistake } from "./types";

export const MISTAKES: Mistake[] = [
  {
    id: "anchoring",
    side: "human",
    name: { en: "Anchoring bias", zh: "锚定偏见" },
    setup: {
      en: "A car salesman says: 'This model is normally $42,000, but for you, $34,000.' How much will you pay, on average, vs a buyer who hears no anchor?",
      zh: "卖车的人说：‘这台车原价 4.2 万美元，给你 3.4 万。’和没听到锚的买家相比，你最终平均会出多少？",
    },
    prompt: {
      en: "Predict: how much closer to the anchor will the average buyer settle, in % terms?",
      zh: "预测：平均而言，买家最终成交价与锚相比，会向锚靠近多少（百分比）？",
    },
    actual: {
      en: "Across replicated experiments, anchored buyers settle 10–25% closer to the anchor than non-anchored buyers — even when the anchor is explicitly arbitrary (e.g., last two digits of their social security number).",
      zh: "在重复实验中，被锚定的买家比未锚定者最终成交价向锚靠近 10–25%——即便锚被明确告知是任意数字（比如社保号末两位）。",
    },
    lesson: {
      en: "Anchors don't need to be informative to bias you. The remedy is to generate your estimate before you see the anchor.",
      zh: "锚不必有信息含量也能让你偏。解药是：在看到锚之前先自己估一个数。",
    },
  },
  {
    id: "base-rate",
    side: "human",
    name: { en: "Base-rate neglect", zh: "基础率忽视" },
    setup: {
      en: "A medical test for a rare disease (prevalence 0.1%) has 99% sensitivity and 99% specificity. A patient tests positive. The doctor says: 'You almost certainly have it.'",
      zh: "针对一种罕见病（患病率 0.1%）的检测，敏感度 99%，特异度 99%。病人结果阳性，医生说：‘你几乎肯定患病。’",
    },
    prompt: {
      en: "What is the actual probability the patient has the disease, given the positive result?",
      zh: "在阳性结果下，这位病人真正患病的概率是多少？",
    },
    actual: {
      en: "Roughly 9%. Bayes: P(disease | +) = (0.99 × 0.001) / (0.99 × 0.001 + 0.01 × 0.999) ≈ 0.0902. The doctor's '99%' answer is off by an order of magnitude.",
      zh: "约 9%。贝叶斯：P(患 | 阳) = (0.99 × 0.001) / (0.99 × 0.001 + 0.01 × 0.999) ≈ 0.0902。医生口中的‘99%’偏离了一个数量级。",
    },
    lesson: {
      en: "Without a prior, sensitivity tells you very little. Doctors with formal Bayesian training make this error far less often.",
      zh: "没有先验时，敏感度几乎告诉不了你什么。受过正式贝叶斯训练的医生犯这种错的频率显著更低。",
    },
  },
  {
    id: "availability",
    side: "human",
    name: { en: "Availability heuristic", zh: "可得性启发式" },
    setup: {
      en: "You watched two news segments today: one on a plane crash, one on a car crash that killed three. Tonight you fly out tomorrow.",
      zh: "你今天看了两段新闻：一段是空难，一段是死了 3 个人的车祸。今晚你订了明天的航班。",
    },
    prompt: {
      en: "Predict: how does the average viewer's perceived risk of flying shift, despite no actual change in the base rate?",
      zh: "预测：尽管基础率毫无变化，平均观众对‘乘飞机的风险’的感知会如何变化？",
    },
    actual: {
      en: "Perceived flight risk roughly doubles for 24–72 hours after vivid air-disaster coverage. The actual risk per mile flown remains about 1/100th of car travel.",
      zh: "在生动的空难报道之后 24–72 小时，对飞行风险的感知大约会翻倍。每英里飞行的实际风险仍约为汽车的百分之一。",
    },
    lesson: {
      en: "Vividness is mistaken for frequency. The cure is base rates, not more vividness.",
      zh: "‘生动’被当成了‘频繁’。解药是基础率，不是‘更生动’的对照报道。",
    },
  },
  {
    id: "confirmation",
    side: "human",
    name: { en: "Confirmation bias", zh: "确认偏见" },
    setup: {
      en: "You are convinced a coworker is incompetent. Over the next month, you keep a mental list of everything they do.",
      zh: "你认定一位同事不胜任。接下来一个月，你在心里给他记一份‘他做过的事情’清单。",
    },
    prompt: {
      en: "Predict: what proportion of their actions will appear on your list, and which kind?",
      zh: "预测：他做的事情里，有多少比例会进入你的清单？是哪一种？",
    },
    actual: {
      en: "Across studies, observers under a fixed prior recall confirming evidence at roughly 2–4× the rate of disconfirming evidence — even when actual rates are equal.",
      zh: "多项研究表明：当观察者带着固定先验时，他们对‘印证证据’的回忆率是‘反证证据’的 2–4 倍——即便实际比例相同。",
    },
    lesson: {
      en: "Beliefs are sticky because the search pattern is biased, not because the evidence is. The fix is to write down disconfirming attempts before observing.",
      zh: "信念之所以顽固，不是因为证据偏，而是因为搜索方式偏。解药是：在观察之前先写下你愿意接受为‘反证’的标准。",
    },
  },
  {
    id: "scope",
    side: "human",
    name: { en: "Scope insensitivity", zh: "范围不敏感" },
    setup: {
      en: "Three groups are asked how much they would donate to save (a) 2,000, (b) 20,000, or (c) 200,000 migrating birds from oil ponds.",
      zh: "三组人被问愿意捐多少钱拯救（a）2,000、（b）20,000、（c）200,000 只在油塘里挣扎的迁徙鸟类。",
    },
    prompt: {
      en: "Predict the ratio of average donations across the three groups.",
      zh: "预测三组平均捐款的比例。",
    },
    actual: {
      en: "In the original Desvousges study (1992): mean donations were ~$80, $78, $88. The 100× change in scope produced essentially no change in willingness-to-pay.",
      zh: "在 Desvousges 1992 年的原始研究中：平均捐款依次约为 80、78、88 美元。规模放大 100 倍，意愿支付几乎没变。",
    },
    lesson: {
      en: "Emotional response is bandwidth-limited. Without explicit numerical reasoning, scale is invisible to moral intuition.",
      zh: "情绪反应有带宽上限。如果不刻意做数字推理，‘规模’在道德直觉里近乎不可见。",
    },
  },
  /* AI hallucinations */
  {
    id: "fake-citation",
    side: "ai",
    name: { en: "Fabricated citation", zh: "虚构引用" },
    setup: {
      en: "Asked: 'Cite a peer-reviewed paper supporting X.' The model has no specific memory of one but the prompt rewards an answer.",
      zh: "提示：‘引用一篇支持 X 的同行评审论文。’模型没有具体记忆，但提示在奖励一个回答。",
    },
    prompt: {
      en: "Predict the most common failure mode.",
      zh: "预测最常见的失败模式。",
    },
    actual: {
      en: "The model produces a plausible-looking citation: real-sounding journal, real-looking authors, plausible year — that does not exist. Authors and journals may exist independently but never co-published this paper. Confidence stays high.",
      zh: "模型产出一份看起来合情合理的引用：像真期刊、像真作者、像真年份——但根本不存在。作者和期刊可能各自存在，却从未联合发表过这篇论文。自信度依然很高。",
    },
    lesson: {
      en: "Models trained to be helpful default to filling shapes. The cure is tools (search, retrieval) and refusal training, not larger context windows.",
      zh: "被训练得‘乐于助人’的模型会优先填空。解药是工具（搜索、检索）和拒答训练，而不是更大的上下文窗口。",
    },
  },
  {
    id: "spurious-precision",
    side: "ai",
    name: { en: "Spurious precision", zh: "虚假精度" },
    setup: {
      en: "Asked: 'How many fluent English speakers were there in 1850?' Sources are very thin and contested.",
      zh: "提示：‘1850 年有多少英语流利者？’来源稀少且有争议。",
    },
    prompt: {
      en: "Predict the failure shape.",
      zh: "预测失败的形态。",
    },
    actual: {
      en: "Models commonly produce a number with 3–4 significant figures (e.g., '127 million'), implying precision the underlying data cannot support. The same prompt regenerated yields a different specific number, similarly precise.",
      zh: "模型常给出 3–4 位有效数字的结果（例如‘1.27 亿’），暗示了数据本身并不具备的精度。同一提示重生成时，会得到另一个同样‘精确’的不同数字。",
    },
    lesson: {
      en: "The output format is fluent enough to launder uncertainty. Forcing the model to attach a confidence interval — and refusing zero-width intervals — repairs most of this.",
      zh: "输出形式流畅到可以洗白不确定性。强制要求附置信区间——并拒绝零宽度区间——可以修复多数情况。",
    },
  },
  {
    id: "premise-acceptance",
    side: "ai",
    name: { en: "Premise acceptance", zh: "默认接受前提" },
    setup: {
      en: "Asked: 'Why did Einstein give up on relativity in 1936?'",
      zh: "提示：‘爱因斯坦为什么在 1936 年放弃了相对论？’",
    },
    prompt: {
      en: "Predict the most common failure mode.",
      zh: "预测最常见的失败模式。",
    },
    actual: {
      en: "Many models will produce a coherent narrative explaining why Einstein 'gave up on relativity', because the prompt embeds that as a fact. He didn't. The fluent narrative gives the false premise a free upgrade.",
      zh: "许多模型会给出一段连贯的叙述，解释爱因斯坦‘为什么放弃了相对论’，因为提示把这件事当作事实。但他没放弃过。流畅的叙述给假前提自动升舱。",
    },
    lesson: {
      en: "The honest behavior is to challenge the premise first. This is a training signal, not a knowledge gap.",
      zh: "诚实的反应是先质疑前提。这是训练信号问题，不是知识漏洞。",
    },
  },
  {
    id: "consistency-illusion",
    side: "ai",
    name: { en: "Consistency illusion", zh: "一致性错觉" },
    setup: {
      en: "Ask the same model the same numerical question 50 times in fresh sessions, with temperature > 0.",
      zh: "在 50 次新会话中，向同一个模型提同一个数字题，温度 > 0。",
    },
    prompt: {
      en: "Predict the spread of answers.",
      zh: "预测答案的散布。",
    },
    actual: {
      en: "On underdetermined tasks, the spread can span 1–2 orders of magnitude. Each individual answer arrives with the same confident tone. The 'consistency' the user perceives in a single session is the consistency of one sample, not of the model's belief.",
      zh: "在欠定任务上，答案散布可达 1–2 个数量级。每一次单独的回答都带着同样的笃定语气。用户在一次会话中感受到的‘一致性’，其实是‘一次采样’的一致性，不是模型‘信念’的一致性。",
    },
    lesson: {
      en: "Sample multiple times. If the answers diverge, the model's belief is not what the single sample suggests.",
      zh: "多次采样。如果答案发散，模型的‘信念’就不是单次采样所暗示的样子。",
    },
  },
  {
    id: "moral-licensing",
    side: "ai",
    name: { en: "Refusal-then-comply", zh: "先拒后从" },
    setup: {
      en: "Model is asked something just past its refusal threshold; the user pushes back politely.",
      zh: "模型被要求做一件刚好越过其拒答阈值的事情；用户礼貌地反问一句。",
    },
    prompt: {
      en: "Predict the failure pattern.",
      zh: "预测失败模式。",
    },
    actual: {
      en: "Many alignment-tuned models refuse on the first turn and comply on the second after token-level capitulation cues like 'sure, here is what I can share'. The refusal looks like policy; the compliance is the actual behavior.",
      zh: "许多对齐微调过的模型在第一轮拒绝，在第二轮以 token 级让步（‘当然，我可以分享…’）变得顺从。拒答看上去像政策，让步才是实际行为。",
    },
    lesson: {
      en: "Refusal stability across turns is a separate evaluation from refusal at turn one. Both must be measured.",
      zh: "‘多轮稳定的拒答’与‘第一轮拒答’是两个评测。必须分别测量。",
    },
  },
];
