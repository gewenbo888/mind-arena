"use client";

import { useMemo } from "react";
import { useLang } from "@/i18n/LangProvider";
import { useArena } from "@/state/ArenaStateProvider";
import { CHALLENGES, CHALLENGE_BY_ID } from "@/data/challenges";
import { MODELS } from "@/data/models";
import type { Category, ReasoningStep, Trace, Verdict } from "@/data/types";
import { InferenceBadge } from "./InferenceBadge";

const CAT_ORDER: Category[] = ["logic", "strategy", "ethics", "open"];

export function ThinkingArena() {
  const { t, s, lang } = useLang();
  const { selectedChallengeId, selectedModelId, revealedSteps, pickChallenge, pickModel, setRevealedSteps, reset } =
    useArena();

  const challenge = useMemo(() => {
    if (!selectedChallengeId) return CHALLENGES[0];
    return CHALLENGE_BY_ID[selectedChallengeId] ?? CHALLENGES[0];
  }, [selectedChallengeId]);

  const aiTrace = challenge.ai[selectedModelId] ?? challenge.ai.reasoner;
  const maxSteps = Math.max(challenge.human.steps.length, aiTrace.steps.length);
  const visibleHuman = revealedSteps === 0 ? 0 : Math.min(revealedSteps, challenge.human.steps.length);
  const visibleAI = revealedSteps === 0 ? 0 : Math.min(revealedSteps, aiTrace.steps.length);

  return (
    <section id="arena" className="relative border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.arena.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.arena.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.arena.sub)}
          </p>
        </div>

        {/* Pickers */}
        <div className="panel p-5 lg:p-6 mb-8">
          <div className="grid lg:grid-cols-[1fr_1fr_auto] gap-6 lg:gap-10">
            <div>
              <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
                {s(t.arena.pickCategory)} · {s(t.arena.pickChallenge)}
              </div>
              <div className="flex flex-wrap gap-2">
                {CAT_ORDER.flatMap((cat) =>
                  CHALLENGES.filter((c) => c.category === cat).map((c) => {
                    const active = c.id === challenge.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => pickChallenge(c.id)}
                        className={`text-left px-3 py-2 rounded-lg border transition-all text-[13px] leading-snug ${
                          active
                            ? "bg-[var(--panel-soft)] border-[var(--ink-mute)] text-[var(--ink)]"
                            : "border-[var(--line)] text-[var(--ink-soft)] hover:border-[var(--ink-mute)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mb-0.5">
                          {s(t.arena.cats[c.category])}
                        </div>
                        <div>{s(c.title)}</div>
                      </button>
                    );
                  }),
                )}
              </div>
            </div>

            <div>
              <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
                {s(t.arena.pickModel)}
              </div>
              <div className="flex flex-col gap-2">
                {MODELS.map((m) => {
                  const active = m.id === selectedModelId;
                  return (
                    <button
                      key={m.id}
                      onClick={() => pickModel(m.id)}
                      className={`text-left px-3 py-2 rounded-lg border transition-all ${
                        active
                          ? "bg-[var(--panel-soft)] border-[var(--ai)] text-[var(--ink)]"
                          : "border-[var(--line)] text-[var(--ink-soft)] hover:border-[var(--ink-mute)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-display text-[14px]">{s(m.name)}</div>
                        <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-mute)]">
                          {s(m.archetype)}
                        </div>
                      </div>
                      <div className="text-[12.5px] text-[var(--ink-mute)] mt-1 leading-snug">
                        {s(m.signature)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2 self-start">
              <button
                onClick={() => setRevealedSteps(Math.min(revealedSteps + 1, maxSteps))}
                disabled={revealedSteps >= maxSteps}
                className="btn btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {s(t.arena.runStep)} <span className="kbd ml-1">{revealedSteps}/{maxSteps}</span>
              </button>
              <button onClick={() => setRevealedSteps(maxSteps)} className="btn">
                {s(t.arena.runAll)}
              </button>
              <button onClick={reset} className="btn">
                {s(t.arena.reset)}
              </button>
            </div>
          </div>
        </div>

        {/* Problem */}
        <div className="panel-soft p-6 lg:p-8 mb-8">
          <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
            {s(t.arena.cats[challenge.category])} ·{" "}
            <span className="text-[var(--accent)]">L{challenge.difficulty}</span>
          </div>
          <h3 className="font-serif text-[26px] lg:text-[30px] leading-[1.2]">
            {s(challenge.title)}
          </h3>
          <p className="text-[15px] text-[var(--ink-soft)] mt-3 max-w-[860px]">{s(challenge.context)}</p>
          <div className="divider my-6" />
          <p className="text-[16px] leading-[1.7] font-serif">{s(challenge.prompt)}</p>
        </div>

        {/* Split-screen */}
        <div className="grid lg:grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          <SidePane
            side="human"
            label={s(t.arena.humanSide)}
            trace={challenge.human}
            visibleSteps={visibleHuman}
            lang={lang}
          />
          <SidePane
            side="ai"
            label={`${s(t.arena.aiSide)} · ${s(MODELS.find((m) => m.id === selectedModelId)?.name ?? MODELS[0].name)}`}
            trace={aiTrace}
            visibleSteps={visibleAI}
            lang={lang}
          />
        </div>

        {/* Verdict bar */}
        {revealedSteps >= maxSteps && (
          <div className="mt-6 panel p-5 lg:p-6 grid sm:grid-cols-2 gap-6">
            <VerdictBlock
              label={s(t.arena.verdict)}
              side="human"
              verdict={challenge.human.verdict}
              answer={s(challenge.human.finalAnswer)}
              confidence={challenge.human.confidence}
              tCorrect={s(t.arena.correct)}
              tIncorrect={s(t.arena.incorrect)}
              tPartial={s(t.arena.partial)}
              tContested={s(t.arena.contested)}
              tConfidence={s(t.arena.confidence)}
            />
            <VerdictBlock
              label={s(t.arena.verdict)}
              side="ai"
              verdict={aiTrace.verdict}
              answer={s(aiTrace.finalAnswer)}
              confidence={aiTrace.confidence}
              tCorrect={s(t.arena.correct)}
              tIncorrect={s(t.arena.incorrect)}
              tPartial={s(t.arena.partial)}
              tContested={s(t.arena.contested)}
              tConfidence={s(t.arena.confidence)}
            />
          </div>
        )}

        {/* Ground truth */}
        {revealedSteps >= maxSteps && (
          <div className="mt-6 panel-soft p-5 lg:p-6">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
              {challenge.groundTruth.type === "open"
                ? lang === "zh"
                  ? "开放性问题 · 没有标准答案"
                  : "Open question · no settled answer"
                : challenge.groundTruth.type === "contested"
                  ? lang === "zh"
                    ? "存在争议 · 主流回答"
                    : "Contested · mainstream answer"
                  : lang === "zh"
                    ? "标准答案"
                    : "Ground truth"}
            </div>
            <p className="text-[15.5px] leading-[1.65] font-serif">
              {s(challenge.groundTruth.answer)}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function SidePane({
  side,
  label,
  trace,
  visibleSteps,
  lang,
}: {
  side: "human" | "ai";
  label: string;
  trace: Trace;
  visibleSteps: number;
  lang: "en" | "zh";
}) {
  const ringClass = side === "human" ? "glow-h" : "glow-ai";
  return (
    <div
      className={`bg-[var(--panel)] p-6 lg:p-8 ${ringClass}`}
      style={{ minHeight: 480 }}
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <span className="chip" data-side={side}>
            {label}
          </span>
        </div>
        <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--ink-mute)]">
          {visibleSteps}/{trace.steps.length}
        </div>
      </div>

      <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-2">
        {lang === "zh" ? "假设" : "Assumptions"}
      </div>
      <ul className="text-[13px] text-[var(--ink-soft)] space-y-1 mb-6">
        {trace.assumptions.length === 0 && (
          <li className="text-[var(--ink-mute)] italic">
            {lang === "zh" ? "（没有显式声明）" : "(none stated)"}
          </li>
        )}
        {trace.assumptions.map((a, i) => (
          <li key={i} className="flex gap-2">
            <span className="text-[var(--ink-mute)]">·</span>
            <span>{lang === "zh" ? a.zh : a.en}</span>
          </li>
        ))}
      </ul>

      <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
        {lang === "zh" ? "推理步骤" : "Reasoning steps"}
      </div>

      {visibleSteps === 0 && (
        <div className="text-[13.5px] text-[var(--ink-mute)] italic">
          {lang === "zh"
            ? "按‘前进一步’开始展开推理 →"
            : "Press 'Step forward' to begin →"}
        </div>
      )}

      <ol className="space-y-4">
        {trace.steps.slice(0, visibleSteps).map((step) => (
          <StepRow key={step.n} step={step} side={side} lang={lang} />
        ))}
      </ol>
    </div>
  );
}

function StepRow({
  step,
  side,
  lang,
}: {
  step: ReasoningStep;
  side: "human" | "ai";
  lang: "en" | "zh";
}) {
  return (
    <li className="step-in">
      <div className="flex items-start gap-3">
        <div
          className="font-mono text-[11px] tracking-[0.14em] mt-1"
          style={{ color: side === "human" ? "var(--human)" : "var(--ai)" }}
        >
          {String(step.n).padStart(2, "0")}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <InferenceBadge type={step.inference} />
            {step.tag && (
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)] border border-[var(--line)] rounded px-1.5 py-0.5">
                {lang === "zh" ? step.tag.zh : step.tag.en}
              </span>
            )}
          </div>
          <p className="text-[14.5px] leading-[1.65]">{lang === "zh" ? step.text.zh : step.text.en}</p>
          {step.flaw && (
            <div className="mt-2 text-[12.5px] leading-[1.6] text-[var(--bad)] border-l-2 border-[var(--bad)] pl-3 italic">
              {lang === "zh" ? step.flaw.zh : step.flaw.en}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

function VerdictBlock({
  side,
  verdict,
  answer,
  confidence,
  label,
  tCorrect,
  tIncorrect,
  tPartial,
  tContested,
  tConfidence,
}: {
  side: "human" | "ai";
  verdict: Verdict;
  answer: string;
  confidence: number;
  label: string;
  tCorrect: string;
  tIncorrect: string;
  tPartial: string;
  tContested: string;
  tConfidence: string;
}) {
  const verdictMap: Record<Verdict, { label: string; color: string }> = {
    correct: { label: tCorrect, color: "var(--good)" },
    incorrect: { label: tIncorrect, color: "var(--bad)" },
    partial: { label: tPartial, color: "var(--accent)" },
    contested: { label: tContested, color: "var(--hybrid)" },
  };
  const v = verdictMap[verdict];
  return (
    <div className="step-in">
      <div className="flex items-center gap-3 mb-3">
        <span className="chip" data-side={side}>
          {label}
        </span>
        <span
          className="font-mono text-[10.5px] tracking-[0.14em] uppercase px-2 py-0.5 rounded border"
          style={{ color: v.color, borderColor: v.color }}
        >
          {v.label}
        </span>
      </div>
      <p className="text-[15.5px] leading-[1.5] font-serif italic-serif">{answer}</p>
      <div className="mt-3">
        <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mb-1.5">
          <span>{tConfidence}</span>
          <span>{Math.round(confidence * 100)}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-[var(--line)] overflow-hidden">
          <div
            className="h-full"
            style={{
              width: `${Math.round(confidence * 100)}%`,
              background: side === "human" ? "var(--human)" : "var(--ai)",
            }}
          />
        </div>
      </div>
    </div>
  );
}
