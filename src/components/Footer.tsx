import { useInView } from "../hooks/useInView";

const GITHUB = "https://github.com/Me-FoxXY";

const marquee = [
  "React",
  "Next.js",
  "TypeScript",
  "Three.js",
  "WebGL",
  "Node.js",
  "Python",
  "Tailwind",
  "Blender",
];

/** Footer: tech marquee ticker + copyright + social links. */
export default function Footer() {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <footer className={"reveal-section" + (inView ? " is-revealed" : "")} ref={ref}>
      <div className="marquee-track" aria-hidden="true">
        <div className="marquee-inner">
          {[...marquee, ...marquee].map((item, i) => (
            <span key={i}>
              {item}
              <span className="dot" style={{ marginLeft: "3rem" }}>
                •
              </span>
            </span>
          ))}
        </div>
      </div>
      <div className="footer-row">
        <p className="footer-copy">© 2026 Rahul R.M. — Engineered for the Fun Web</p>
        <div className="footer-links">
          <a href={GITHUB} className="hov magnetic" target="_blank" rel="noopener noreferrer">
            Github
          </a>
          <a href="#" className="hov magnetic">
            LinkedIn
          </a>
          <a href="#" className="hov magnetic">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
