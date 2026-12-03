import WordReveal from "./WordReveal";
import { useInView } from "../hooks/useInView";

// Self-hosted, on-brand placeholders (no external hotlink, no stand-in face).
// TODO(rahul): drop your real portrait + a candid/lens shot into /public and
// point these at them, e.g. "/portrait.jpg" and "/polaroid.jpg".
const PORTRAIT = "/portrait-placeholder.svg";
const POLAROID = "/polaroid-placeholder.svg";

/** About / manifesto section. */
export default function About() {
  const [ref, inView] = useInView<HTMLElement>();
  const rev = inView ? " is-revealed" : "";
  return (
    <section className={"section reveal-section" + rev} id="about" ref={ref}>
      <div className="wrap">
        <div className="about-grid">
          <div className={"portrait-wrap tilt-card-wrapper reveal-section" + rev}>
            <div className="portrait-frame tilt-card hov">
              <img
                src={PORTRAIT}
                alt="Stylized monochrome portrait"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="portrait-overlay" />
            </div>

            <div className={"polaroid reveal-section reveal-d2" + rev}>
              <img
                src={POLAROID}
                alt="Vintage camera lens"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <p className="polaroid-txt">Photography informs every line of code.</p>
            </div>
          </div>

          <div className={"manifesto reveal-section reveal-d1" + rev}>
            <h2 className={"focus-text" + (inView ? " is-in-focus" : "")}>
              <WordReveal
                words={[
                  { text: "I treat" },
                  { text: "digital" },
                  { text: "experiences" },
                  { text: "like" },
                  { text: "photographic", className: "accent" },
                  { text: "compositions.", className: "accent" },
                ]}
              />
            </h2>
            <p>
              Architecture. Lighting. Focus. In both code and photography, the
              goal is to capture attention and guide the eye through structural
              intent.
            </p>
            <p>
              Bridging the gap between raw backend mechanics and fluid frontend
              aesthetics to build products that feel intentionally engineered.
            </p>
            <a href="#contact" className="cta hov magnetic">
              Initiate Connection
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
