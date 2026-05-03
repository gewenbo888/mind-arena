"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { LEADERBOARD } from "@/data/leaderboard";
import type { LeaderRow } from "@/data/types";

const COLS: { key: keyof Omit<LeaderRow, "id" | "name" | "type">; tk: "accuracy" | "depth" | "original" | "cal" }[] = [
  { key: "accuracy", tk: "accuracy" },
  { key: "depth", tk: "depth" },
  { key: "originality", tk: "original" },
  { key: "calibration", tk: "cal" },
];

export function SkillMap() {
  const { t, s, lang } = useLang();
  const [sortKey, setSortKey] = useState<"composite" | (typeof COLS)[number]["key"]>("composite");

  const rows = useMemo(() => {
    const withTotal = LEADERBOARD.map((r) => ({
      ...r,
      composite:
        Math.round((r.accuracy * 0.35 + r.depth * 0.25 + r.originality * 0.2 + r.calibration * 0.2) * 10) / 10,
    }));
    return [...withTotal].sort((a, b) => {
      const av = (a[sortKey as keyof typeof a] as number) ?? 0;
      const bv = (b[sortKey as keyof typeof b] as number) ?? 0;
      return bv - av;
    });
  }, [sortKey]);

  return (
    <section id="leaderboard" className="relative border-t border-[var(--line)] bg-[var(--bg-soft)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid lg:grid-cols-[280px_1fr] gap-10 lg:gap-16 mb-12">
          <div>
            <div className="eyebrow">{s(t.leaders.eyebrow)}</div>
            <h2 className="headline text-[34px] lg:text-[42px] mt-6 max-w-[300px]">
              {s(t.leaders.title)}
            </h2>
          </div>
          <p className="text-[16px] leading-[1.7] font-serif text-[var(--ink-soft)] max-w-[680px] self-end">
            {s(t.leaders.sub)}
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_460px] gap-px bg-[var(--line)] border border-[var(--line)] rounded-2xl overflow-hidden">
          {/* Table */}
          <div className="bg-[var(--panel)] p-6 lg:p-7 overflow-x-auto">
            <div className="flex items-center gap-3 mb-5">
              <span className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)]">
                {s(t.leaders.sortBy)}
              </span>
              <button
                onClick={() => setSortKey("composite")}
                className={`font-mono text-[10.5px] tracking-[0.14em] uppercase px-2.5 py-1 rounded border transition-all ${
                  sortKey === "composite"
                    ? "border-[var(--accent)] text-[var(--accent)]"
                    : "border-[var(--line)] text-[var(--ink-soft)] hover:border-[var(--ink-mute)]"
                }`}
              >
                {s(t.leaders.cols.total)}
              </button>
              {COLS.map((c) => (
                <button
                  key={c.key}
                  onClick={() => setSortKey(c.key)}
                  className={`font-mono text-[10.5px] tracking-[0.14em] uppercase px-2.5 py-1 rounded border transition-all ${
                    sortKey === c.key
                      ? "border-[var(--accent)] text-[var(--accent)]"
                      : "border-[var(--line)] text-[var(--ink-soft)] hover:border-[var(--ink-mute)]"
                  }`}
                >
                  {s(t.leaders.cols[c.tk])}
                </button>
              ))}
            </div>

            <table className="w-full text-[13px]">
              <thead>
                <tr className="text-left font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--ink-mute)]">
                  <th className="pb-3 font-normal">{s(t.leaders.cols.agent)}</th>
                  <th className="pb-3 font-normal">{s(t.leaders.cols.type)}</th>
                  {COLS.map((c) => (
                    <th key={c.key} className="pb-3 font-normal text-right tabular-nums">
                      {s(t.leaders.cols[c.tk])}
                    </th>
                  ))}
                  <th className="pb-3 font-normal text-right tabular-nums">
                    {s(t.leaders.cols.total)}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} className="border-t border-[var(--line)]">
                    <td className="py-4">
                      <div className="font-display text-[15px]">{s(r.name)}</div>
                    </td>
                    <td className="py-4">
                      <span className="chip" data-side={r.type === "human" ? "human" : r.type === "ai" ? "ai" : "hybrid"}>
                        {r.type === "human"
                          ? s(t.arena.humanSide)
                          : r.type === "ai"
                            ? s(t.arena.aiSide)
                            : lang === "zh"
                              ? "混合"
                              : "Hybrid"}
                      </span>
                    </td>
                    {COLS.map((c) => (
                      <td key={c.key} className="py-4 text-right">
                        <BarCell value={r[c.key as keyof LeaderRow] as number} />
                      </td>
                    ))}
                    <td className="py-4 text-right font-mono text-[14px] tabular-nums text-[var(--accent)]">
                      {(r as LeaderRow & { composite: number }).composite}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Radar */}
          <div className="bg-[var(--panel-soft)] p-6 lg:p-7 flex flex-col items-center">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mb-4">
              {lang === "zh" ? "雷达比较" : "Radar comparison"}
            </div>
            <RadarChart rows={LEADERBOARD} lang={lang} />
            <div className="mt-5 grid grid-cols-2 gap-2 w-full">
              {LEADERBOARD.map((r) => (
                <div key={r.id} className="flex items-center gap-2 text-[12px]">
                  <span
                    className="inline-block w-3 h-1 rounded-full"
                    style={{ background: colorOf(r) }}
                  />
                  <span className="text-[var(--ink-soft)]">{s(r.name)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BarCell({ value }: { value: number }) {
  return (
    <div className="flex items-center justify-end gap-2.5">
      <div className="w-20 h-1.5 rounded-full bg-[var(--line)] overflow-hidden">
        <div className="h-full bg-[var(--ink)]" style={{ width: `${value}%` }} />
      </div>
      <span className="font-mono text-[12px] tabular-nums text-[var(--ink-soft)] w-7 text-right">
        {value}
      </span>
    </div>
  );
}

function colorOf(r: LeaderRow) {
  if (r.type === "human") return "var(--human)";
  if (r.type === "hybrid") return "var(--hybrid)";
  if (r.id === "fast") return "#9ba0aa";
  if (r.id === "creative") return "var(--accent)";
  return "var(--ai)";
}

function RadarChart({ rows, lang }: { rows: LeaderRow[]; lang: "en" | "zh" }) {
  const W = 380;
  const H = 380;
  const cx = W / 2;
  const cy = H / 2;
  const R = 130;
  const axes = lang === "zh"
    ? ["准确", "深度", "原创", "校准"]
    : ["ACC", "DEPTH", "ORIG", "CAL"];
  const N = 4;

  const angle = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / N;
  const point = (i: number, v: number) => {
    const r = (v / 100) * R;
    return [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))];
  };

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[380px]">
      {/* concentric rings */}
      {[0.25, 0.5, 0.75, 1].map((f) => (
        <polygon
          key={f}
          points={Array.from({ length: N })
            .map((_, i) => {
              const r = R * f;
              return `${cx + r * Math.cos(angle(i))},${cy + r * Math.sin(angle(i))}`;
            })
            .join(" ")}
          fill="none"
          stroke="var(--line)"
          strokeWidth="0.8"
        />
      ))}
      {/* axes */}
      {Array.from({ length: N }).map((_, i) => (
        <line
          key={i}
          x1={cx}
          y1={cy}
          x2={cx + R * Math.cos(angle(i))}
          y2={cy + R * Math.sin(angle(i))}
          stroke="var(--line)"
          strokeWidth="0.8"
        />
      ))}
      {/* axis labels */}
      {axes.map((label, i) => {
        const r = R + 16;
        const x = cx + r * Math.cos(angle(i));
        const y = cy + r * Math.sin(angle(i));
        return (
          <text
            key={label}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="var(--font-mono)"
            fontSize="10"
            letterSpacing="2"
            fill="var(--ink-mute)"
          >
            {label}
          </text>
        );
      })}
      {/* polygons */}
      {rows.map((r) => {
        const c = colorOf(r);
        const pts = [r.accuracy, r.depth, r.originality, r.calibration].map((v, i) =>
          point(i, v),
        );
        const ptsStr = pts.map((p) => `${p[0]},${p[1]}`).join(" ");
        return (
          <g key={r.id}>
            <polygon
              points={ptsStr}
              fill={c}
              fillOpacity="0.12"
              stroke={c}
              strokeWidth="1.4"
            />
            {pts.map((p, i) => (
              <circle key={i} cx={p[0]} cy={p[1]} r="2.6" fill={c} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
