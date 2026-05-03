import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Premise } from "@/components/Premise";
import { ThinkingArena } from "@/components/ThinkingArena";
import { ReasoningDecomposition } from "@/components/ReasoningDecomposition";
import { DifferenceAnalyzer } from "@/components/DifferenceAnalyzer";
import { MistakeLab } from "@/components/MistakeLab";
import { HybridMode } from "@/components/HybridMode";
import { SkillMap } from "@/components/SkillMap";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <ThinkingArena />
        <ReasoningDecomposition />
        <DifferenceAnalyzer />
        <MistakeLab />
        <HybridMode />
        <SkillMap />
        <Premise />
      </main>
      <Footer />
    </>
  );
}
