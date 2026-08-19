import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an element has entered the viewport, as React state.
 *
 * Reveal state must live in React (not an imperatively-toggled DOM class):
 * when any parent re-renders — e.g. clicking a project filter — React rewrites
 * the element's className from its props. A class added directly to the DOM by
 * an observer would be wiped on that render, making already-revealed content
 * (project cards, headings) vanish. Keeping it in state keeps it in the
 * className React owns, so it survives re-renders.
 */
export function useInView<T extends HTMLElement>(
  threshold = 0.15,
): readonly [React.RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Respect users who prefer no motion: reveal immediately.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.unobserve(e.target);
          }
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}
