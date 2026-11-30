import { useEffect, useState } from "react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#intro-lab", label: "Intro Lab" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const curtainLinks = [
  { href: "#home", label: "Home" },
  { href: "#work", label: "Work" },
  { href: "#intro-lab", label: "Intro Lab" },
  { href: "#stack", label: "Stack" },
  { href: "#about", label: "Archive" },
  { href: "#contact", label: "Contact" },
];

/** Fixed header + full-screen curtain menu (mobile). */
export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header>
        <a href="#home" className="nav-brand hov magnetic">
          Rahul R.M.
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hov magnetic">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          className="menu-toggle hov magnetic"
          aria-label="Open navigation"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span></span>
          <span></span>
        </button>
      </header>

      <div
        className={"curtain" + (open ? " open" : "")}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <button
          className="curtain-close hov magnetic"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>
        <p className="curtain-name">RAHUL R.M.</p>
        <p className="curtain-sub">Developer &amp; Photographer</p>
        <ul className="curtain-nav">
          {curtainLinks.map((l, i) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="menu-link hov magnetic"
                onClick={() => setOpen(false)}
              >
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
