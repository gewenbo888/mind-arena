"use client";

import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { HYBRID_LOOPS } from "@/data/hybrid";
import { CHALLENGE_BY_ID } from "@/data/challenges";

export function HybridMode() {
  const { t, s, lang } = useLang();
  const [activeId, setActiveId] = useState(HYBRID_LOOPS[0].challengeId);
  const loop = HYBRID_LOOPS.find((l) => l.challengeId === activeId) ?? HYBRID_LOOPS[0];
  const challenge = CHALLENGE_BY_ID[loop.challengeId];

  return (
    <section id="hybrid" className="relative border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.hybrid.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.hybrid.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.hybrid.sub)}
          </p>
        </div>

        {/* Loop selector */}
        <div className="flex flex-wrap gap-2 mb-8">
          {HYBRID_LOOPS.map((l) => {
            const c = CHALLENGE_BY_ID[l.challengeId];
            const active = l.challengeId === activeId;
            return (
              <button
                key={l.challengeId}
                onClick={() => setActiveId(l.challengeId)}
                className={`px-4 py-2 rounded-lg border transition-all text-[13px] ${
                  active
                    ? "bg-[var(--panel-soft)] border-[var(--hybrid)] text-[var(--ink)]"
                    : "border-[var(--line)] text-[var(--ink-soft)] hover:border-[var(--ink-mute)]"
                }`}
              >
                {s(c.title)}
              </button>
            );
          })}
        </div>

        {/* Three-stage flow */}
        <div className="grid lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden mb-6">
          {/* Stage 1: Draft */}
          <Stage
            label={s(t.hybrid.stages.draft)}
            tone="human"
            text={s(loop.draft.text)}
            metrics={{
              accuracy: loop.draft.accuracy,
              depth: loop.draft.depth,
              creativity: loop.draft.creativity,
            }}
            lang={lang}
          />
          {/* Stage 2: Critique */}
          <Stage
            label={s(t.hybrid.stages.critique)}
            tone="ai"
            text={s(loop.critique.text)}
            lang={lang}
            critique
          />
          {/* Stage 3: Revise */}
          <Stage
            label={s(t.hybrid.stages.revise)}
            tone="hybrid"
            text={s(loop.revision.text)}
            metrics={{
              accuracy: loop.revision.accuracy,
              depth: loop.revision.depth,
              creativity: loop.revision.creativity,
            }}
            lang={lang}
          />
        </div>

        {/* Delta */}
        <div className="panel-soft p-6 lg:p-7 flex flex-col lg:flex-row gap-6 lg:gap-10 items-start">
          <div className="flex-shrink-0">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--hybrid)] mb-2">
              {s(t.hybrid.stages.delta)}
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <DeltaMetric
                from={loop.draft.accuracy}
                to={loop.revision.accuracy}
                label={lang === "zh" ? "准确率" : "Accuracy"}
              />
              <DeltaMetric
                from={loop.draft.depth}
                to={loop.revision.depth}
                label={lang === "zh" ? "深度" : "Depth"}
              />
              <DeltaMetric
                from={loop.draft.creativity}
                to={loop.revision.creativity}
                label={lang === "zh" ? "创造力" : "Creativity"}
              />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-serif italic text-[15px] leading-[1.65] text-[var(--ink-soft)]">
              {s(loop.delta)}
            </p>
            <div className="divider my-5" />
            <p className="text-[12.5px] leading-[1.6] text-[var(--ink-mute)]">
              {s(t.hybrid.notes)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stage({
  label,
  tone,
  text,
  metrics,
  lang,
  critique,
}: {
  label: string;
  tone: "human" | "ai" | "hybrid";
  text: string;
  metrics?: { accuracy: number; depth: number; creativity: number };
  lang: "en" | "zh";
  critique?: boolean;
}) {
  return (
    <div className="bg-[var(--panel)] p-6 lg:p-7 flex flex-col" style={{ minHeight: 320 }}>
      <span className="chip mb-4" data-side={tone}>
        {label}
      </span>
      <p className="text-[14.5px] leading-[1.65] font-serif flex-1">
        {critique ? <span className="italic-serif">{text}</span> : text}
      </p>
      {metrics && (
        <div className="mt-5 pt-5 border-t border-[var(--line)] grid grid-cols-3 gap-3 text-center">
          <Metric label={lang === "zh" ? "准确" : "ACC"} value={metrics.accuracy} tone={tone} />
          <Metric label={lang === "zh" ? "深度" : "DEPTH"} value={metrics.depth} tone={tone} />
          <Metric label={lang === "zh" ? "创意" : "CREAT"} value={metrics.creativity} tone={tone} />
        </div>
      )}
    </div>
  );
}

function Metric({ label, value, tone }: { label: string; value: number; tone: "human" | "ai" | "hybrid" }) {
  const color = tone === "human" ? "var(--human)" : tone === "ai" ? "var(--ai)" : "var(--hybrid)";
  return (
    <div>
      <div className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-1.5">
        {label}
      </div>
      <div className="text-[18px] font-display tabular-nums" style={{ color }}>
        {value}
      </div>
    </div>
  );
}

function DeltaMetric({ from, to, label }: { from: number; to: number; label: string }) {
  const delta = to - from;
  const positive = delta >= 0;
  return (
    <div>
      <div className="font-mono text-[9.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-1.5">
        {label}
      </div>
      <div className="font-display text-[18px] tabular-nums">
        <span className="text-[var(--ink-mute)]">{from}</span>
        <span className="mx-1.5 text-[var(--ink-mute)]">→</span>
        <span className="text-[var(--hybrid)]">{to}</span>
      </div>
      <div
        className="font-mono text-[10px] tabular-nums mt-0.5"
        style={{ color: positive ? "var(--good)" : "var(--bad)" }}
      >
        {positive ? "+" : ""}
        {delta}
      </div>
    </div>
  );
}
