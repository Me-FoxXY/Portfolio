import { useEffect } from "react";

/**
 * Custom cursor: an instant dot + an easing-lag ring. The ring grows and
 * squares off while hovering any `.hov` element. Uses event delegation so it
 * covers dynamically-rendered elements (project links, tech tiles, …).
 */
export function useCursor(
  dotRef: React.RefObject<HTMLDivElement | null>,
  ringRef: React.RefObject<HTMLDivElement | null>,
): void {
  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Skip the whole thing on touch / coarse pointers.
    if (window.matchMedia("(max-width: 768px)").matches) return;

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };
    const onEnter = () => {
      dot.style.opacity = ring.style.opacity = "1";
    };
    const onLeave = () => {
      dot.style.opacity = ring.style.opacity = "0";
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseenter", onEnter, { passive: true });
    document.addEventListener("mouseleave", onLeave, { passive: true });

    const onOver = (e: MouseEvent) => {
      if ((e.target as Element).closest?.(".hov")) ring.classList.add("active");
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as Element).closest?.(".hov"))
        ring.classList.remove("active");
    };
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    let raf = 0;
    const tick = () => {
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseenter", onEnter);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [dotRef, ringRef]);
}
