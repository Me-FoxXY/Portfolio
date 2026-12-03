import WordReveal from "./WordReveal";
import { useInView } from "../hooks/useInView";

const PORTRAIT = "/about-portrait.png";

/** About / manifesto section. */
export default function About() {
  const [ref, inView] = useInView<HTMLElement>();
  const rev = inView ? " is-revealed" : "";
  return (
    <section className={"section reveal-section" + rev} id="about" ref={ref}>
      <div className="wrap">
        <div className="about-grid">
          <div className={"portrait-wrap reveal-section" + rev}>
            <div className="portrait-frame hov">
              <img
                src={PORTRAIT}
                alt="Rahul R.M. outdoors beside a motorcycle"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="portrait-overlay" />
            </div>

            <div className="polaroid">
              <img
                src={PORTRAIT}
                alt="Detail of Rahul R.M. with his motorcycle"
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
