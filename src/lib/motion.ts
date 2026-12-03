/**
 * Motion preferences. The CSS `@media (prefers-reduced-motion)` block in
 * index.css neutralises CSS animations/transitions, but the WebGL + Three.js
 * render loops are JS requestAnimationFrame loops that CSS cannot touch. These
 * helpers let that JS honour the same preference (pause loops, render a single
 * static frame) so "reduce motion" is respected end-to-end.
 */

const QUERY = "(prefers-reduced-motion: reduce)";

/** True when the user has asked their OS to minimise motion. */
export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(QUERY).matches
  );
}

/**
 * Smooth-scroll helper that degrades to an instant jump under reduced motion.
 * @param id  the target element id (without the leading '#')
 */
export function scrollToId(id: string): void {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}
