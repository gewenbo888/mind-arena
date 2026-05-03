"use client";

import { useLang } from "@/i18n/LangProvider";
import { CHALLENGES } from "@/data/challenges";
import { MISTAKES } from "@/data/mistakes";
import { MODELS } from "@/data/models";

export function Hero() {
  const { t, s } = useLang();
  const totalSteps = CHALLENGES.reduce(
    (acc, c) =>
      acc +
      c.human.steps.length +
      Object.values(c.ai).reduce((a, x) => a + x.steps.length, 0),
    0,
  );

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-20 w-[500px] h-[500px] rounded-full bg-[var(--human)] opacity-[0.06] blur-[120px]" />
        <div className="absolute -bottom-40 -right-20 w-[500px] h-[500px] rounded-full bg-[var(--ai)] opacity-[0.06] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10 pt-20 lg:pt-32 pb-20 lg:pb-28">
        <div className="eyebrow mb-8">{s(t.hero.eyebrow)}</div>

        <h1 className="headline text-[44px] sm:text-[64px] lg:text-[88px] max-w-[1100px]">
          {s(t.hero.title1)}{" "}
          <span className="italic-serif text-[var(--accent)]">{s(t.hero.titleEm)}</span>{" "}
          {s(t.hero.title2)}
          <br className="hidden sm:block" />
          {s(t.hero.title3)}
        </h1>

        <p className="mt-10 max-w-[760px] text-[17px] leading-[1.7] text-[var(--ink-soft)] font-serif">
          {s(t.hero.sub)}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#arena" className="btn btn-primary">
            {s(t.hero.cta1)}
            <span aria-hidden>→</span>
          </a>
          <a href="#premise" className="btn">
            {s(t.hero.cta2)}
          </a>
        </div>

        <div className="mt-16 lg:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)] rounded-xl overflow-hidden">
          <Stat n={String(CHALLENGES.length)} label={s(t.hero.statKnown)} />
          <Stat n={String(totalSteps)} label={s(t.hero.statSteps)} />
          <Stat n={String(MISTAKES.length)} label={s(t.hero.statBiases)} />
          <Stat n={String(MODELS.length)} label={s(t.hero.statModels)} />
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="bg-[var(--bg)] px-6 py-7">
      <div className="font-display text-[30px] sm:text-[36px] tracking-tight">{n}</div>
      <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--ink-mute)] mt-1">
        {label}
      </div>
    </div>
  );
}
