import { useState } from "react";
import { applyTheme, themes } from "../theme/themes";

/** Floating pill that live-recolours the whole site (CSS vars + hero shader). */
export default function ThemeSelector() {
  const [active, setActive] = useState(0);

  return (
    <div className="theme-selector" aria-label="Background Theme Selector">
      {themes.map((t, i) => (
        <button
          key={t.name}
          className={"theme-btn hov magnetic" + (i === active ? " is-active" : "")}
          aria-label={`${t.label} Theme`}
          title={t.label}
          onClick={() => {
            applyTheme(t);
            setActive(i);
          }}
        >
          <span
            className="swatch"
            style={{ background: t.swatchBg, borderColor: t.swatchBorder }}
          />
          <span className="theme-label">{t.label}</span>
        </button>
      ))}
    </div>
  );
}
