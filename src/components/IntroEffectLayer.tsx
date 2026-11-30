import { useEffect, useRef, useState } from "react";
import type { IntroConcept, IntroVariant } from "../data/introConcepts";

interface IntroEffectLayerProps {
  concept: IntroConcept;
  variant: IntroVariant;
  className?: string;
  loading?: "eager" | "lazy";
}

/** Isolates the concept's animated canvas so it decorates, rather than replaces, portfolio content. */
export default function IntroEffectLayer({ concept, variant, className = "", loading = "lazy" }: IntroEffectLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const src = visible && pageVisible ? `${concept.html}?embed=1&theme=${variant.theme}&effect=1` : "about:blank";

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    observer.observe(layer);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const forwardPointer = (event: PointerEvent) => {
      const doc = frameRef.current?.contentDocument;
      const frameWindow = doc?.defaultView;
      if (!doc || !frameWindow) return;
      const rect = frameRef.current!.getBoundingClientRect();
      const init = { clientX: event.clientX - rect.left, clientY: event.clientY - rect.top, bubbles: true };
      doc.dispatchEvent(new frameWindow.MouseEvent("mousemove", init));
      frameWindow.dispatchEvent(new frameWindow.MouseEvent("mousemove", init));
      doc.dispatchEvent(new frameWindow.PointerEvent("pointermove", { ...init, pointerId: event.pointerId, pointerType: event.pointerType }));
      frameWindow.dispatchEvent(new frameWindow.PointerEvent("pointermove", { ...init, pointerId: event.pointerId, pointerType: event.pointerType }));
    };
    window.addEventListener("pointermove", forwardPointer);
    return () => window.removeEventListener("pointermove", forwardPointer);
  }, [variant.id]);

  const isolateCanvas = () => {
    const doc = frameRef.current?.contentDocument;
    if (!doc || doc.head.querySelector("style[data-portfolio-intro-layer]")) return;
    const style = doc.createElement("style");
    style.dataset.portfolioIntroLayer = "true";
    style.textContent = `
      html,body{width:100%!important;height:100%!important;min-height:0!important;margin:0!important;overflow:hidden!important;background:transparent!important}
      body *{visibility:hidden!important} body canvas{visibility:visible!important}
      canvas{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;display:block!important;visibility:visible!important;background:transparent!important;pointer-events:none!important}
    `;
    doc.head.appendChild(style);
  };

  return (
    <div ref={layerRef} className={`intro-effect-layer ${className}`} aria-hidden="true">
      <iframe key={variant.id} ref={frameRef} src={src} title={`${variant.label} animated background`} tabIndex={-1} aria-hidden="true" loading={loading} onLoad={isolateCanvas} />
    </div>
  );
}
