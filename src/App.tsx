import { useEffect } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Cursor from "./components/Cursor";
import Overlays from "./components/Overlays";
import Nav from "./components/Nav";
import ThemeSelector from "./components/ThemeSelector";
import Hero from "./components/Hero";
import Work from "./components/Work";
import TechStack from "./components/TechStack";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useInteractions } from "./hooks/useInteractions";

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
  useInteractions();
  useScrollSpy();

  return (
    <>
      <Overlays />
      <Cursor />
      <Nav />
      <ThemeSelector />
      <main>
        <Hero />
        <Work />
        <TechStack />
        <About />
        <Contact />
      </main>
      <Footer />
      <SpeedInsights />
    </>
  );
}
