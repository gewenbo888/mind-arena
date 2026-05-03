"use client";

import { useMemo } from "react";
import { useLang } from "@/i18n/LangProvider";
import { useArena } from "@/state/ArenaStateProvider";
import { CHALLENGE_BY_ID, CHALLENGES } from "@/data/challenges";
import { MODELS } from "@/data/models";
import type { InferenceType, Trace } from "@/data/types";
import { InferenceBadge } from "./InferenceBadge";

const TYPES: InferenceType[] = [
  "deductive",
  "inductive",
  "abductive",
  "probabilistic",
  "analogical",
  "heuristic",
];

const COLOR: Record<InferenceType, string> = {
  deductive: "var(--ai)",
  inductive: "var(--accent)",
  abductive: "var(--hybrid)",
  probabilistic: "#7dc6ff",
  analogical: "var(--human)",
  heuristic: "#9ba0aa",
};

export function ReasoningDecomposition() {
  const { t, s, lang } = useLang();
  const { selectedChallengeId, selectedModelId } = useArena();
  const challenge =
    (selectedChallengeId && CHALLENGE_BY_ID[selectedChallengeId]) || CHALLENGES[0];
  const aiTrace = challenge.ai[selectedModelId] ?? challenge.ai.reasoner;

  const aiName =
    MODELS.find((m) => m.id === selectedModelId)?.name ?? MODELS[0].name;

  return (
    <section id="decompose" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.decompose.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.decompose.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.decompose.sub)}
          </p>
        </div>

        {/* Legend */}
        <div className="panel p-5 lg:p-6 mb-8">
          <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-4">
            {s(t.decompose.legend)}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {TYPES.map((tp) => (
              <div key={tp} className="flex items-start gap-3">
                <InferenceBadge type={tp} />
                <span className="text-[12.5px] text-[var(--ink-soft)] leading-snug">
                  {s(t.decompose.descriptions[tp])}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          <ReasoningGraph
            label={s(t.arena.humanSide)}
            side="human"
            trace={challenge.human}
            lang={lang}
          />
          <ReasoningGraph
            label={`${s(t.arena.aiSide)} · ${s(aiName)}`}
            side="ai"
            trace={aiTrace}
            lang={lang}
          />
        </div>
      </div>
    </section>
  );
}

function ReasoningGraph({
  label,
  side,
  trace,
  lang,
}: {
  label: string;
  side: "human" | "ai";
  trace: Trace;
  lang: "en" | "zh";
}) {
  const counts = useMemo(() => {
    const c: Record<InferenceType, number> = {
      deductive: 0,
      inductive: 0,
      abductive: 0,
      probabilistic: 0,
      analogical: 0,
      heuristic: 0,
    };
    for (const s of trace.steps) c[s.inference]++;
    return c;
  }, [trace]);

  const total = trace.steps.length || 1;
  const W = 560;
  const H = 280;
  const padX = 50;
  const padY = 50;
  const innerW = W - padX * 2;
  const stepW = trace.steps.length > 1 ? innerW / (trace.steps.length - 1) : 0;

  return (
    <div className="bg-[var(--panel)] p-6 lg:p-8">
      <div className="flex items-center justify-between mb-5">
        <span className="chip" data-side={side}>
          {label}
        </span>
        <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--ink-mute)]">
          {trace.steps.length} {lang === "zh" ? "步" : "steps"}
        </div>
      </div>

      {/* Graph */}
      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
          {/* baseline */}
          <line x1={padX} y1={H - padY} x2={W - padX} y2={H - padY} stroke="var(--line)" strokeWidth="1" />

          {/* connecting line */}
          {trace.steps.length > 1 && (
            <polyline
              points={trace.steps
                .map((s, i) => {
                  const x = padX + i * stepW;
                  const idx = TYPES.indexOf(s.inference);
                  const y = padY + ((H - padY * 2) * idx) / (TYPES.length - 1);
                  return `${x},${y}`;
                })
                .join(" ")}
              fill="none"
              stroke={side === "human" ? "var(--human)" : "var(--ai)"}
              strokeWidth="1.4"
              strokeOpacity="0.35"
            />
          )}

          {/* nodes */}
          {trace.steps.map((step, i) => {
            const x = padX + i * stepW;
            const idx = TYPES.indexOf(step.inference);
            const y = padY + ((H - padY * 2) * idx) / (TYPES.length - 1);
            const c = COLOR[step.inference];
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="8" fill={c} fillOpacity="0.16" stroke={c} strokeWidth="1.2" />
                <text
                  x={x}
                  y={y + 3}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize="9"
                  fill={c}
                >
                  {step.n}
                </text>
                {step.flaw && (
                  <circle
                    cx={x}
                    cy={y}
                    r="14"
                    fill="none"
                    stroke="var(--bad)"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                    opacity="0.7"
                  />
                )}
              </g>
            );
          })}

          {/* y-axis labels */}
          {TYPES.map((tp, i) => {
            const y = padY + ((H - padY * 2) * i) / (TYPES.length - 1);
            return (
              <text
                key={tp}
                x={padX - 8}
                y={y + 3}
                textAnchor="end"
                fontFamily="var(--font-mono)"
                fontSize="9"
                fill="var(--ink-mute)"
              >
                {tp.slice(0, 4).toUpperCase()}
              </text>
            );
          })}

          {/* x-axis label */}
          <text
            x={W / 2}
            y={H - 8}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
            fontSize="9"
            fill="var(--ink-mute)"
            letterSpacing="2"
          >
            {lang === "zh" ? "步骤序号 →" : "STEP → "}
          </text>
        </svg>
      </div>

      {/* Counts */}
      <div className="mt-6">
        <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
          {lang === "zh" ? "推理类型分布" : "Inference distribution"}
        </div>
        <div className="space-y-2">
          {TYPES.filter((tp) => counts[tp] > 0).map((tp) => {
            const pct = Math.round((counts[tp] / total) * 100);
            return (
              <div key={tp} className="flex items-center gap-3">
                <div className="w-[110px]">
                  <InferenceBadge type={tp} />
                </div>
                <div className="flex-1 h-1.5 rounded-full bg-[var(--line)] overflow-hidden">
                  <div
                    className="h-full"
                    style={{ width: `${pct}%`, background: COLOR[tp] }}
                  />
                </div>
                <div className="font-mono text-[11px] text-[var(--ink-mute)] tabular-nums w-12 text-right">
                  {counts[tp]} · {pct}%
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
