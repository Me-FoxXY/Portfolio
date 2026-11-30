import { useMemo, useState } from "react";
import { useInView } from "../hooks/useInView";
import { introConcepts, findIntroVariant, type IntroConcept } from "../data/introConcepts";
import IntroEffectLayer from "./IntroEffectLayer";

interface IntroShowcaseProps {
  appliedIntro: string | null;
  onApply: (variantId: string) => void;
}

export default function IntroShowcase({ appliedIntro, onApply }: IntroShowcaseProps) {
  const initial = findIntroVariant(appliedIntro);
  const [activeId, setActiveId] = useState(initial?.variant.id ?? introConcepts[0].variants[0].id);
  const [sectionRef, inView] = useInView<HTMLElement>();
  const active = useMemo(() => findIntroVariant(activeId)!, [activeId]);

  const chooseConcept = (concept: IntroConcept) => setActiveId(concept.variants[0].id);

  return (
    <section ref={sectionRef} id="intro-lab" className={"section reveal-section intro-lab" + (inView ? " is-revealed" : "")}>
      <div className="wrap">
        <div className="intro-lab-heading">
          <div>
            <p className="section-eyebrow">Five concepts / Twenty-one visual modes</p>
            <h2 className="section-heading">Intro <span>Lab</span></h2>
            <p className="intro-lab-copy">Each concept below previews its original artwork. Choose a mode to preview its animation, then apply that visual layer behind Rahul R.M. and the existing intro copy.</p>
          </div>
          <a className="intro-download hov magnetic" href="/downloads/portfolio-intro-showcase.zip" download>
            <span>Download intro collection</span><small>ZIP · 5 concepts · standalone HTML</small>
          </a>
        </div>

        <div className="intro-lab-workspace">
          <div className="intro-controls">
            <p className="section-eyebrow">Choose a concept</p>
            <div className="intro-concept-grid" role="group" aria-label="Intro concepts">
              {introConcepts.map((concept) => (
                <button key={concept.id} type="button" className={`intro-concept-card${active.concept.id === concept.id ? " is-selected" : ""}`} onClick={() => chooseConcept(concept)} aria-pressed={active.concept.id === concept.id}>
                  <img src={concept.previewImage} alt="" loading="lazy" />
                  <span>{concept.name}</span>
                  <small>{concept.variants.length} modes</small>
                </button>
              ))}
            </div>
            <div className="intro-mode-heading">
              <div><p className="section-eyebrow">{active.concept.family}</p><h3>{active.concept.name}</h3></div>
              <p>{active.concept.description}</p>
            </div>
            <div className="intro-variant-list" role="group" aria-label={`${active.concept.name} visual modes`}>
              {active.concept.variants.map((variant, index) => (
                <button key={variant.id} type="button" className={activeId === variant.id ? "is-active" : ""} aria-pressed={activeId === variant.id} onClick={() => setActiveId(variant.id)}>
                  <span>{String(index + 1).padStart(2, "0")}</span>{variant.label}
                </button>
              ))}
            </div>
          </div>

          <div className="intro-live-preview">
          <div className="intro-live-heading">
            <div><p className="section-eyebrow">Live individual preview</p><h3>{active.variant.label} <span>· {active.concept.name}</span></h3></div>
            <button className="intro-apply hov magnetic" type="button" onClick={() => onApply(active.variant.id)}>
              {appliedIntro === active.variant.id ? "Applied to portfolio ✓" : "Apply this intro to portfolio ↗"}
            </button>
          </div>
          <div className="intro-frame-wrap intro-effect-preview">
            {appliedIntro === activeId ? (
              <div className="intro-applied-preview">
                <p className="section-eyebrow">This visual effect is active on the portfolio hero</p>
                <h2>Rahul R.M.</h2>
                <a href="#home">View applied intro ↑</a>
              </div>
            ) : (
              <>
                <IntroEffectLayer concept={active.concept} variant={active.variant} className="intro-preview-effect" />
                <div className="hero-fg">
                  <div className="hero-content-grid">
                    <div className="hero-text-col">
                      <h1 className="hero-name">Rahul R.M.</h1>
                      <div className="hero-typewriter-wrap"><p className="hero-type">Full Stack Developer &amp; Frontend Designer</p></div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
          {appliedIntro && <div className="intro-after-apply"><a className="intro-reset-link" href="#home">View applied intro ↑</a><button className="intro-reset-link" type="button" onClick={() => window.dispatchEvent(new CustomEvent("portfolio-intro-reset"))}>Restore the original portfolio opening</button></div>}
          </div>
        </div>
      </div>
    </section>
  );
}
