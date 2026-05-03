import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk, Spectral } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/i18n/LangProvider";
import { ArenaStateProvider } from "@/state/ArenaStateProvider";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});
const serif = Spectral({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mind-arena.psyverse.fun"),
  title: "Mind Arena | 思维竞技场",
  description:
    "A side-by-side study of how humans and AI models reason. Mind Arena exposes thinking as a process — assumptions, inferences, mistakes, hybrids — across logic, strategy, ethics, and open-ended problems. 一个研究人类与 AI 推理过程的平台：拆解假设、推理步骤、错误模式与混合思维，覆盖逻辑、策略、伦理与开放性问题。",
  keywords: [
    "human vs AI reasoning",
    "reasoning benchmark",
    "cognitive science",
    "AI reasoning",
    "human cognition",
    "thinking process",
    "cognitive biases",
    "AI hallucinations",
    "hybrid intelligence",
    "step-by-step reasoning",
    "人机推理",
    "思维过程",
    "认知科学",
    "AI 推理",
    "认知偏见",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Mind Arena · 思维竞技场" }],
    title: "Mind Arena — Human vs AI Thinking, Side by Side",
    description:
      "Expose reasoning as a process. Compare how humans and AI models break down assumptions, inferences, and mistakes across logic, strategy, ethics, and open-ended problems.",
    url: "https://mind-arena.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Mind Arena — Human vs AI Thinking",
    description:
      "A bilingual platform that exposes how humans and AI models reason — step by step, side by side.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#08090c" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
        <LangProvider>
          <ArenaStateProvider>{children}</ArenaStateProvider>
        </LangProvider>
      </body>
    </html>
  );
}
