import { useCallback, useEffect, useMemo, useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Cursor from "./components/Cursor";
import Overlays from "./components/Overlays";
import Nav from "./components/Nav";
import ThemeSelector from "./components/ThemeSelector";
import Hero from "./components/Hero";
import Work from "./components/Work";
import CommandPalette from "./components/CommandPalette";
import IntroShowcase from "./components/IntroShowcase";
import TechStack from "./components/TechStack";
import GitHubActivity from "./components/GitHubActivity";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useInteractions } from "./hooks/useInteractions";
import { findIntroVariant } from "./data/introConcepts";
import { applyTheme, themes } from "./theme/themes";

/** Scroll-spy: highlight the header nav link of the section in view. */
function useScrollSpy() {
  useEffect(() => {
    const navAs = document.querySelectorAll<HTMLAnchorElement>(".nav-links a");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          navAs.forEach((a) => {
            a.style.color =
              a.getAttribute("href") === "#" + id ? "var(--primary)" : "";
          });
        }
      },
      { threshold: 0.45 },
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  const [appliedIntro, setAppliedIntro] = useState<string | null>(() => {
    const stored = window.localStorage.getItem("portfolio-applied-intro");
    return findIntroVariant(stored) ? stored : null;
  });
  const applied = useMemo(() => findIntroVariant(appliedIntro), [appliedIntro]);

  const restoreOriginalIntro = useCallback(() => {
    window.localStorage.removeItem("portfolio-applied-intro");
    setAppliedIntro(null);
    applyTheme(themes[0]);
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: 0 }));
  }, []);

  const applyIntro = useCallback((variantId: string) => {
    const selection = findIntroVariant(variantId);
    if (!selection) return;
    window.localStorage.setItem("portfolio-applied-intro", variantId);
    setAppliedIntro(variantId);
    applyTheme(themes[selection.concept.portfolioTheme]);
    window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: selection.concept.portfolioTheme }));
  }, []);

  useEffect(() => {
    const reset = () => restoreOriginalIntro();
    window.addEventListener("portfolio-intro-reset", reset);
    if (applied) {
      applyTheme(themes[applied.concept.portfolioTheme]);
      window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: applied.concept.portfolioTheme }));
    }
    return () => window.removeEventListener("portfolio-intro-reset", reset);
  }, [applied, restoreOriginalIntro]);

  useInteractions();
  useScrollSpy();

  return (
    <>
      <a className="skip-link" href="#work">Skip to content</a>
      <Overlays />
      <Cursor />
      <Nav />
      <ThemeSelector />
      <CommandPalette />
      <main id="main">
        <Hero introEffect={applied} />
        <Work />
        <IntroShowcase appliedIntro={appliedIntro} onApply={applyIntro} />
        <TechStack />
        <GitHubActivity />
        <About />
        <Contact />
      </main>
      <Footer />
      <SpeedInsights />
    </>
  );
}
