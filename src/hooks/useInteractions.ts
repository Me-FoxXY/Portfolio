import { useEffect } from "react";

/**
 * Magnetic pull (`.magnetic`) + 3D tilt (`.tilt-card-wrapper` → `.tilt-card`).
 * Document-level delegation so it covers every matching element and survives
 * React re-renders.
 *
 * Perf: pointer events are only *recorded* on move (cheap); the actual DOM
 * reads/writes are coalesced into a single rAF tick, so moving the mouse fast
 * can never queue more work than one update per frame.
 */
export function useInteractions(): void {
  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let target: Element | null = null;
    let pending = false;

    let activeMagnetic: HTMLElement | null = null;
    let activeTiltWrap: HTMLElement | null = null;

    const apply = () => {
      pending = false;
      const t = target;

      // --- Magnetic ---
      const mag = t ? t.closest<HTMLElement>(".magnetic") : null;
      if (mag) {
        const rect = mag.getBoundingClientRect();
        const x = mouseX - rect.left - rect.width / 2;
        const y = mouseY - rect.top - rect.height / 2;
        mag.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        activeMagnetic = mag;
      } else if (activeMagnetic) {
        activeMagnetic.style.transform = "translate(0px, 0px)";
        activeMagnetic = null;
      }

      // --- Tilt ---
      const wrap = t ? t.closest<HTMLElement>(".tilt-card-wrapper") : null;
      // While the cursor is over a link/button, freeze the tilt (don't update)
      // so the target can't drift under the pointer — keeps buttons clickable.
      const overInteractive = t ? t.closest("a, button") : null;
      if (wrap) {
        if (!overInteractive) {
          const card = wrap.querySelector<HTMLElement>(".tilt-card");
          if (card) {
            const rect = wrap.getBoundingClientRect();
            const px = mouseX - rect.left;
            const py = mouseY - rect.top;
            const rotateX = ((py - rect.height / 2) / (rect.height / 2)) * -8;
            const rotateY = ((px - rect.width / 2) / (rect.width / 2)) * 8;
            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
          }
        }
        activeTiltWrap = wrap;
      } else if (activeTiltWrap) {
        const card = activeTiltWrap.querySelector<HTMLElement>(".tilt-card");
        if (card) card.style.transform = "rotateX(0deg) rotateY(0deg)";
        activeTiltWrap = null;
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      target = e.target as Element;
      if (!pending) {
        pending = true;
        requestAnimationFrame(apply);
      }
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    return () => document.removeEventListener("mousemove", onMove);
  }, []);
}
