import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import CaseStudy from "./components/CaseStudy";
import ProjectExplorer from "./components/ProjectExplorer";
import AskMe from "./components/AskMe";
import ArchitectureDiagram, { type StageRequest } from "./components/ArchitectureDiagram";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [askOpen, setAskOpen] = useState(false);
  const [stageRequest, setStageRequest] = useState<StageRequest | null>(null);
  // A new key clears the project filters, so a linked project is always visible.
  const [explorerKey, setExplorerKey] = useState(0);
  const resetExplorer = () => setExplorerKey((k) => k + 1);

  // Lets each card light up under the pointer.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - box.left}px`);
      card.style.setProperty("--y", `${e.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero
          onAsk={() => setAskOpen(true)}
          onSelectStage={(stage) => setStageRequest((r) => ({ stage, key: (r?.key ?? 0) + 1 }))}
        />
        <About />
        <Skills onOpenProject={resetExplorer} />
        <Experience />
        <CaseStudy />
        <ProjectExplorer key={explorerKey} />
        <ArchitectureDiagram request={stageRequest} />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <AskMe open={askOpen} setOpen={setAskOpen} onOpenProject={resetExplorer} />
    </MotionConfig>
  );
}
