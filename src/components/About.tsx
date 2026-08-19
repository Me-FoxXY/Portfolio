import WordReveal from "./WordReveal";
import { useInView } from "../hooks/useInView";

// NOTE: portrait + polaroid use the original placeholder images. Drop a real
// portrait into /public and swap these two src values when ready.
const PORTRAIT =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAA3Quo7Nzfx1mJvNSyiNaIgz8ConyaEv6bP0FX5-Gb7dTh7Gw_ABcP-0xskSUxd376JbI09elJPARdKooKWjnUnI_ZTDsBCwZOEa03iHBpi6eSzbzVcmsiusYgvn3HOxykQEL2tjJwy48OPGPwSLUprN7Rs1fBhPIrxnY8Ortb9Gx_gz5hJUVFOcN_5UgoWixPfyV24e7lIHWOPGPwbVkmm_Lzt0M5WhhfVI6_w3CpR_CEvhaKOOcXVf3oL-YfU_ReNeh21Zt18UZO";
const POLAROID =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAyWsFT0-l5f5RpL78Ux5WG1lFQEENtcXifyfxtH7XTmynRO_nYI634kszgQApELC_MRCTdrAyY8Hjtu90BmR3OV3YaooEFMNEAWw1ygesTGwO8jHiRPaEGXofkwlvnpBI3fLmtZ41VsTjpSPJTMGnLJAbsV1LVKb0fOrikSS0bLXvMY8QtYZLZb86-56z22gAzoTyZKI-_FTRK5mhEhVbHu49jHdeghS_5b0Jh9HYMPCbvexjtw6LhpqybRiT--vL1A37RGdE-b_3Y";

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
