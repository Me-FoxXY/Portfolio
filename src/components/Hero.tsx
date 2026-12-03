import { useEffect, useRef, useState } from "react";
import { initHeroWebGL } from "../three/heroWebGL";
import { initHeroParticles } from "../three/heroParticles";
import type { IntroConcept, IntroVariant } from "../data/introConcepts";
import IntroEffectLayer from "./IntroEffectLayer";
import WordReveal from "./WordReveal";

/** Hero: dual animated backgrounds (WebGL noise + Three.js letter particles). */
export default function Hero({ introEffect }: { introEffect?: { concept: IntroConcept; variant: IntroVariant } }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const threeRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(true);
  const [shown, setShown] = useState(false);

  // Hero is above the fold — play its entrance once on mount.
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const three = threeRef.current;
    if (!section || !canvas || !three || introEffect) return;

    // Pause both render loops while the hero is off-screen.
    const io = new IntersectionObserver(
      (e) => {
        activeRef.current = e[0].isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(section);

    const isActive = () => activeRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const narrowScreen = window.matchMedia("(max-width: 760px)").matches;
    const disposeGL = !reduceMotion && !narrowScreen ? initHeroWebGL(canvas, isActive) : () => {};
    const disposeParticles = !reduceMotion ? initHeroParticles(three, isActive) : () => {};

    return () => {
      io.disconnect();
      disposeGL();
      disposeParticles();
    };
  }, [introEffect?.variant.id]);

  return (
    <section
      className={"section reveal-section" + (shown ? " is-revealed" : "") + (introEffect ? " hero-has-intro" : "")}
      id="home"
      ref={sectionRef}
    >
      {introEffect && <IntroEffectLayer concept={introEffect.concept} variant={introEffect.variant} className="hero-intro-effect" loading="eager" />}
      <div className="hero-bg">
        <canvas id="hero-canvas" ref={canvasRef} />
      </div>

      <div id="threejs-container" ref={threeRef} />

      <div className="hero-fg">
        <div className="hero-content-grid">
          <div className="hero-text-col">
            <h1 className={"hero-name focus-text" + (shown ? " is-in-focus" : "")}>
              <WordReveal words={[{ text: "Rahul" }, { text: "R.M." }]} />
            </h1>
            <div className="hero-typewriter-wrap">
              <p
                className="hero-type"
                aria-label="Full Stack Developer and Part-time Photographer"
              >
                Full Stack Developer &amp; Part-time Photographer
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <span className="hero-scroll-label">Scroll</span>
        <div className="hero-scroll-line" />
      </div>
    </section>
  );
}
