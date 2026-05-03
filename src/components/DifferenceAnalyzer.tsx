"use client";

import { useMemo } from "react";
import { useLang } from "@/i18n/LangProvider";
import { useArena } from "@/state/ArenaStateProvider";
import { CHALLENGES, CHALLENGE_BY_ID } from "@/data/challenges";
import type { Trace } from "@/data/types";

const AXES = ["speed", "depth", "creativity", "consistency", "calibration"] as const;
type Axis = (typeof AXES)[number];

export function DifferenceAnalyzer() {
  const { t, s, lang } = useLang();
  const { selectedChallengeId, selectedModelId } = useArena();
  const challenge =
    (selectedChallengeId && CHALLENGE_BY_ID[selectedChallengeId]) || CHALLENGES[0];
  const aiTrace = challenge.ai[selectedModelId] ?? challenge.ai.reasoner;

  const diffs = useMemo(() => {
    return AXES.map((a) => {
      const human = challenge.human.axes[a as keyof Trace["axes"]];
      const ai = aiTrace.axes[a as keyof Trace["axes"]];
      // negative axes for human, positive for AI: map to -1..1
      const delta = (ai - human) / 2; // since each is -100..100, max delta is 200, half = 100. We'll clamp.
      const clamped = Math.max(-100, Math.min(100, delta));
      return { axis: a, human, ai, delta: clamped };
    });
  }, [challenge, aiTrace]);

  return (
    <section id="differ" className="relative border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.differ.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.differ.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.differ.sub)}
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {/* Bars */}
          <div className="bg-[var(--panel)] p-6 lg:p-8">
            <div className="flex items-center justify-between mb-5">
              <div className="font-serif text-[18px]">{s(challenge.title)}</div>
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em]">
                <span className="flex items-center gap-1.5 text-[var(--human)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--human)]" />
                  {s(t.arena.humanSide)}
                </span>
                <span className="flex items-center gap-1.5 text-[var(--ai)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--ai)]" />
                  {s(t.arena.aiSide)}
                </span>
              </div>
            </div>
            <div className="space-y-5">
              {diffs.map((d) => {
                const sign = d.delta > 5 ? "ai" : d.delta < -5 ? "human" : "tied";
                const widthPct = Math.abs(d.delta);
                const labelEn =
                  sign === "human"
                    ? t.differ.where.humanLeans.en
                    : sign === "ai"
                      ? t.differ.where.aiLeans.en
                      : t.differ.where.tied.en;
                const labelZh =
                  sign === "human"
                    ? t.differ.where.humanLeans.zh
                    : sign === "ai"
                      ? t.differ.where.aiLeans.zh
                      : t.differ.where.tied.zh;
                return (
                  <div key={d.axis}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--ink)]">
                        {s(t.differ.axes[d.axis as Axis])}
                      </span>
                      <span
                        className="font-mono text-[10px] tracking-[0.14em] uppercase"
                        style={{
                          color:
                            sign === "human"
                              ? "var(--human)"
                              : sign === "ai"
                                ? "var(--ai)"
                                : "var(--ink-mute)",
                        }}
                      >
                        {lang === "zh" ? labelZh : labelEn}
                      </span>
                    </div>
                    <div className="relative h-3 rounded-full bg-[var(--bg-soft)] overflow-hidden border border-[var(--line)]">
                      {/* center axis */}
                      <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--ink-mute)] opacity-40" />
                      {/* bar */}
                      {sign !== "tied" && (
                        <div
                          className="absolute inset-y-0"
                          style={{
                            left: sign === "ai" ? "50%" : `calc(50% - ${widthPct / 2}%)`,
                            width: `${widthPct / 2}%`,
                            background:
                              sign === "human" ? "var(--human)" : "var(--ai)",
                            opacity: 0.85,
                          }}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div className="bg-[var(--panel-soft)] p-6 lg:p-8 max-h-[600px] overflow-y-auto">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-3">
              {lang === "zh" ? "分析者注解" : "Analyst notes"}
            </div>
            <div className="space-y-4">
              {challenge.diffNotes.map((n, i) => (
                <div key={i}>
                  <div
                    className="font-mono text-[10px] tracking-[0.16em] uppercase mb-1"
                    style={{ color: "var(--ink)" }}
                  >
                    {s(t.differ.axes[n.axis as Axis])}
                  </div>
                  <p className="text-[13px] leading-[1.65] text-[var(--ink-soft)] font-serif">
                    {s(n.note)}
                  </p>
                </div>
              ))}
            </div>
            <div className="divider my-6" />
            <p className="text-[11.5px] italic text-[var(--ink-mute)] leading-relaxed">
              {s(t.differ.notes)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
