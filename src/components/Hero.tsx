import { useEffect, useRef, useState } from "react";
import { initHeroWebGL } from "../three/heroWebGL";
import { initHeroParticles } from "../three/heroParticles";
import WordReveal from "./WordReveal";

/** Hero: dual animated backgrounds (WebGL noise + Three.js letter particles). */
export default function Hero() {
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
    if (!section || !canvas || !three) return;

    // Pause both render loops while the hero is off-screen.
    const io = new IntersectionObserver(
      (e) => {
        activeRef.current = e[0].isIntersecting;
      },
      { threshold: 0 },
    );
    io.observe(section);

    const isActive = () => activeRef.current;
    const disposeGL = initHeroWebGL(canvas, isActive);
    const disposeParticles = initHeroParticles(three, isActive);

    return () => {
      io.disconnect();
      disposeGL();
      disposeParticles();
    };
  }, []);

  return (
    <section
      className={"section reveal-section" + (shown ? " is-revealed" : "")}
      id="home"
      ref={sectionRef}
    >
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
                aria-label="Full Stack Developer & Frontend Designer"
              >
                Full Stack Developer &amp; Frontend Designer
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
