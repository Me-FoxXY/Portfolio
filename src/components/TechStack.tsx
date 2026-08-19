import { useEffect } from "react";
import { techStack } from "../data/techStack";
import { useInView } from "../hooks/useInView";
import WordReveal from "./WordReveal";

/**
 * Interactive 3D "tech sphere": logo tiles distributed on a sphere
 * (golden-angle / Fibonacci), auto-rotating with drag-to-spin inertia.
 *
 * Interaction model (deliberately single-purpose):
 *  - The whole stage is ONE draggable object → drag to spin. Nothing else.
 *  - Tiles are pure display (pointer-events/user-select disabled in CSS), so
 *    they can't be hovered "as clickable" or text-selected mid-drag.
 *  - Drag uses Pointer Events with capture and is rAF-coalesced: no matter how
 *    fast you fling, at most one rotation update is applied per frame, so rapid
 *    spinning can't flood the main thread or freeze the UI.
 */
export default function TechStack() {
  const [sectionRef, inView] = useInView<HTMLElement>();

  useEffect(() => {
    const stage = document.getElementById("techStage");
    const sphere = document.getElementById("techSphere");
    if (!stage || !sphere) return;

    const n = techStack.length;

    const tiles = techStack.map((t) => {
      const el = document.createElement("div");
      el.className = "tech-tile";
      el.style.setProperty("--glow", "#" + t.color);
      const img = document.createElement("img");
      img.src = `https://cdn.simpleicons.org/${t.slug}/${t.color}`;
      img.alt = t.name;
      img.loading = "lazy";
      img.decoding = "async";
      img.draggable = false;
      (img as HTMLImageElement).referrerPolicy = "no-referrer";
      const label = document.createElement("span");
      label.textContent = t.name;
      el.appendChild(img);
      el.appendChild(label);
      sphere.appendChild(el);
      return el;
    });

    const golden = Math.PI * (3 - Math.sqrt(5));
    const pts = techStack.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    });

    let rotX = -0.35;
    let rotY = 0;
    let velX = 0;
    let velY = 0;
    const AUTO = 0.0025;
    const MAX_VEL = 0.12; // clamp fling speed so rapid drags stay smooth

    // Drag state — deltas accumulate here and are consumed once per frame.
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let accX = 0;
    let accY = 0;

    const project = (
      p: { x: number; y: number; z: number },
      rx: number,
      ry: number,
    ) => {
      const cosy = Math.cos(ry);
      const siny = Math.sin(ry);
      const x1 = p.x * cosy - p.z * siny;
      const z1 = p.x * siny + p.z * cosy;
      const cosx = Math.cos(rx);
      const sinx = Math.sin(rx);
      const y1 = p.y * cosx - z1 * sinx;
      const z2 = p.y * sinx + z1 * cosx;
      return { x: x1, y: y1, z: z2 };
    };

    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

    const render = () => {
      if (dragging) {
        // Consume the frame's accumulated drag in one shot.
        rotY += accX * 0.006;
        rotX += accY * 0.006;
        velY = clamp(accX * 0.006, MAX_VEL);
        velX = clamp(accY * 0.006, MAX_VEL);
        accX = 0;
        accY = 0;
      } else {
        rotY += velY + AUTO;
        rotX += velX;
        velX *= 0.93;
        velY *= 0.93;
      }
      // No clamp on rotX: the sphere rotates freely in any direction
      // (horizontal, vertical, and diagonally) without hitting a wall.

      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(155, w / 2 - 46);

      const proj = pts.map((p, i) => ({ i, ...project(p, rotX, rotY) }));
      proj.sort((a, b) => a.z - b.z);
      proj.forEach((p, order) => {
        const el = tiles[p.i];
        const depth = (p.z + 1) / 2;
        const scale = 0.55 + depth * 0.55;
        const opacity = 0.25 + depth * 0.75;
        const tx = cx + p.x * R;
        const ty = cy + p.y * R;
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
        el.style.opacity = String(opacity);
        el.style.zIndex = String(order);
      });
    };

    let raf = 0;
    let running = false;
    const loop = () => {
      render();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(loop);
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(
      (e) => (e[0].isIntersecting ? start() : stop()),
      { threshold: 0.05 },
    );
    io.observe(stage);

    // --- Pointer drag (single interaction) ---
    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      accX = 0;
      accY = 0;
      velX = 0;
      velY = 0;
      stage.setPointerCapture(e.pointerId);
      stage.classList.add("is-dragging");
      // Prevent native image/text drag on desktop, but leave touch alone so the
      // page can still be scrolled vertically past the sphere (touch-action).
      if (e.pointerType !== "touch") e.preventDefault();
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      accX += e.clientX - lastX;
      accY += e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("is-dragging");
      if (stage.hasPointerCapture(e.pointerId))
        stage.releasePointerCapture(e.pointerId);
    };

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);

    start();

    return () => {
      io.disconnect();
      stop();
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
      tiles.forEach((el) => el.remove());
    };
  }, []);

  return (
    <section
      className={"section reveal-section" + (inView ? " is-revealed" : "")}
      id="stack"
      ref={sectionRef}
    >
      <div className="wrap">
        <div className="stack-header">
          <p className="section-eyebrow">Toolkit / Daily Stack</p>
          <h2 className={"section-heading focus-text" + (inView ? " is-in-focus" : "")}>
            <WordReveal
              words={[
                { text: "Technologies" },
                { text: "I" },
                { text: "reach" },
                { text: "for.", className: "accent" },
              ]}
            />
          </h2>
          <p className="tech-count">{techStack.length} technologies · drag to spin</p>
        </div>
        <div className="tech-sphere-stage" id="techStage">
          <div className="tech-sphere" id="techSphere" />
        </div>
        <p className="tech-hint">Click &amp; drag to spin</p>
      </div>
    </section>
  );
}
