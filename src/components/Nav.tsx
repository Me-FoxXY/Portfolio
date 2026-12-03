import { useEffect, useState } from "react";
import { OPEN_CMDK_EVENT } from "./CommandPalette";
import { profile, resumeReady } from "../data/profile";

const openPalette = () =>
  window.dispatchEvent(new CustomEvent(OPEN_CMDK_EVENT));

const links = [
  { href: "#work", label: "Work" },
  { href: "#intro-lab", label: "Intro Lab" },
  { href: "#stack", label: "Stack" },
  { href: "#activity", label: "Activity" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const curtainLinks = [
  { href: "#home", label: "Home" },
  { href: "#work", label: "Work" },
  { href: "#intro-lab", label: "Intro Lab" },
  { href: "#stack", label: "Stack" },
  { href: "#activity", label: "Activity" },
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
          {resumeReady && (
            <li>
              <a href={profile.resume} className="hov magnetic" target="_blank" rel="noopener noreferrer">
                Résumé
              </a>
            </li>
          )}
        </ul>
        <button
          className="nav-cmdk hov magnetic"
          aria-label="Open command palette"
          title="Command palette (⌘K)"
          onClick={openPalette}
        >
          <span aria-hidden="true">⌘</span>
          <span className="nav-cmdk-key">K</span>
        </button>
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
        <p className="curtain-sub">Full Stack Developer &amp; Part-time Photographer</p>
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
