"use client";

import { useLang } from "@/i18n/LangProvider";
import type { InferenceType } from "@/data/types";

const COLORS: Record<InferenceType, string> = {
  deductive: "var(--ai)",
  inductive: "var(--accent)",
  abductive: "var(--hybrid)",
  probabilistic: "#7dc6ff",
  analogical: "var(--human)",
  heuristic: "#9ba0aa",
};

export function InferenceBadge({ type, large = false }: { type: InferenceType; large?: boolean }) {
  const { t, s } = useLang();
  const color = COLORS[type];
  return (
    <span
      className="inline-flex items-center gap-1.5 font-mono uppercase tracking-[0.14em] rounded"
      style={{
        color,
        borderColor: color,
        background: "rgba(255,255,255,0.02)",
        fontSize: large ? 11 : 10,
        padding: large ? "2px 7px" : "1.5px 6px",
        border: "1px solid",
      }}
    >
      <span
        className="inline-block w-1 h-1 rounded-full"
        style={{ background: color }}
      />
      {s(t.decompose.types[type])}
    </span>
  );
}
