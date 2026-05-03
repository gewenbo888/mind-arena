"use client";

import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { MISTAKES } from "@/data/mistakes";
import type { Mistake } from "@/data/types";

export function MistakeLab() {
  const { t, s, lang } = useLang();
  const [filter, setFilter] = useState<"all" | "human" | "ai">("all");
  const visible = MISTAKES.filter((m) => filter === "all" || m.side === filter);

  return (
    <section id="mistakes" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.mistakes.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.mistakes.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.mistakes.sub)}
          </p>
        </div>

        <div className="flex gap-2 mb-8">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
            {lang === "zh" ? "全部" : "All"}
          </FilterChip>
          <FilterChip
            active={filter === "human"}
            onClick={() => setFilter("human")}
            tone="human"
          >
            {s(t.mistakes.side.human)}
          </FilterChip>
          <FilterChip active={filter === "ai"} onClick={() => setFilter("ai")} tone="ai">
            {s(t.mistakes.side.ai)}
          </FilterChip>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {visible.map((m) => (
            <MistakeCard key={m.id} mistake={m} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FilterChip({
  children,
  active,
  onClick,
  tone,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
  tone?: "human" | "ai";
}) {
  return (
    <button
      onClick={onClick}
      className="font-mono text-[11px] tracking-[0.14em] uppercase px-3 py-1.5 rounded-full border transition-all"
      style={
        active
          ? {
              color: tone === "human" ? "var(--human)" : tone === "ai" ? "var(--ai)" : "var(--ink)",
              borderColor:
                tone === "human" ? "var(--human)" : tone === "ai" ? "var(--ai)" : "var(--ink)",
              background:
                tone === "human"
                  ? "rgba(240,168,92,0.08)"
                  : tone === "ai"
                    ? "rgba(92,200,255,0.08)"
                    : "rgba(255,255,255,0.04)",
            }
          : { color: "var(--ink-soft)", borderColor: "var(--line)" }
      }
    >
      {children}
    </button>
  );
}

function MistakeCard({ mistake }: { mistake: Mistake }) {
  const { t, s, lang } = useLang();
  const [revealed, setRevealed] = useState(false);
  return (
    <div
      className="bg-[var(--panel)] p-6 lg:p-7 flex flex-col"
      style={{ minHeight: 360 }}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="chip" data-side={mistake.side}>
          {mistake.side === "human" ? s(t.mistakes.side.human) : s(t.mistakes.side.ai)}
        </span>
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)]">
          #{mistake.id}
        </span>
      </div>

      <h3 className="font-serif text-[20px] leading-[1.2] mb-3">{s(mistake.name)}</h3>

      <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mt-2 mb-1">
        {s(t.mistakes.sections.setup)}
      </div>
      <p className="text-[13.5px] leading-[1.65] text-[var(--ink-soft)] mb-4">
        {s(mistake.setup)}
      </p>

      <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)] mb-1">
        {s(t.mistakes.sections.yourGuess)}
      </div>
      <p className="text-[13px] leading-[1.55] italic-serif text-[var(--ink)] mb-5">
        {s(mistake.prompt)}
      </p>

      <div className="mt-auto">
        {!revealed ? (
          <button onClick={() => setRevealed(true)} className="btn w-full">
            {s(t.mistakes.actions.reveal)}
          </button>
        ) : (
          <div className="step-in">
            <div className="font-mono text-[10px] tracking-[0.14em] uppercase mb-1.5"
              style={{ color: mistake.side === "human" ? "var(--human)" : "var(--ai)" }}
            >
              {s(t.mistakes.sections.actual)}
            </div>
            <p className="text-[13px] leading-[1.6] mb-4">{s(mistake.actual)}</p>
            <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent)] mb-1.5">
              {s(t.mistakes.sections.lesson)}
            </div>
            <p className="text-[13px] leading-[1.6] text-[var(--ink-soft)] italic-serif mb-3">
              {s(mistake.lesson)}
            </p>
            <button
              onClick={() => setRevealed(false)}
              className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-mute)] hover:text-[var(--ink)]"
            >
              ← {s(t.mistakes.actions.hide)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
