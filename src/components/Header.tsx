"use client";

import { useLang } from "@/i18n/LangProvider";

const NAV = [
  { href: "#arena", key: "arena" as const },
  { href: "#decompose", key: "decompose" as const },
  { href: "#differ", key: "differ" as const },
  { href: "#mistakes", key: "mistakes" as const },
  { href: "#hybrid", key: "hybrid" as const },
  { href: "#leaderboard", key: "leaderboard" as const },
  { href: "#premise", key: "manifesto" as const },
];

export function Header() {
  const { lang, toggle, t, s } = useLang();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] backdrop-blur-md bg-[rgba(8,9,12,0.78)]">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <svg width="22" height="22" viewBox="0 0 32 32" aria-hidden>
            <circle cx="11" cy="16" r="4.2" fill="none" stroke="var(--human)" strokeWidth="1.6" />
            <circle cx="21" cy="16" r="4.2" fill="none" stroke="var(--ai)" strokeWidth="1.6" />
            <line x1="16" y1="6" x2="16" y2="26" stroke="var(--line)" strokeWidth="0.8" />
          </svg>
          <span className="font-display text-[15px] tracking-tight">
            {s(t.meta.siteName)}
            <span className="text-[var(--ink-mute)] ml-2 hidden md:inline">
              · {s(t.meta.tagline)}
            </span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV.map((n) => (
            <a
              key={n.key}
              href={n.href}
              className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--ink-soft)] hover:text-[var(--ink)] transition-colors"
            >
              {s(t.nav[n.key])}
            </a>
          ))}
        </nav>

        <button
          onClick={toggle}
          className="font-mono text-[11px] tracking-[0.14em] uppercase border border-[var(--line)] hover:border-[var(--ink-mute)] rounded-full px-3 py-1.5 text-[var(--ink-soft)] hover:text-[var(--ink)] transition-all flex items-center gap-2"
          aria-label="Toggle language"
        >
          <span className={lang === "en" ? "text-[var(--ink)]" : ""}>EN</span>
          <span className="text-[var(--ink-mute)]">/</span>
          <span className={lang === "zh" ? "text-[var(--ink)]" : ""}>中文</span>
        </button>
      </div>
    </header>
  );
}
