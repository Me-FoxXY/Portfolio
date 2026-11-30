export interface Theme {
  name: string;
  label: string;
  swatchBg: string;
  swatchBorder: string;
  vars: Record<string, string>;
  webglBg: [number, number, number];
  webglBlob: [number, number, number];
}

/** Runtime palettes for the full portfolio and its hero shader. */
export const themes: Theme[] = [
  {
    name: "monochrome", label: "B&W", swatchBg: "#181818", swatchBorder: "#ff4d3a",
    webglBg: [0.0706, 0.0706, 0.0706], webglBlob: [0.102, 0.102, 0.102],
    vars: {
      "--bg": "#131313", "--surface": "#131313", "--surface-lo": "#1c1b1b", "--surface-mid": "#201f1f",
      "--surface-hi": "#2a2a2a", "--surface-top": "#353534", "--surface-low": "#0e0e0e",
      "--primary": "#ff4d3a", "--primary-dim": "#ffb4a8", "--primary-ctr": "#ff5541",
      "--secondary": "#adcfb0", "--secondary-light": "#c9ebcb", "--text": "#e5e2e1",
      "--text-muted": "#e5beb7", "--text-dim": "#969085", "--border": "rgba(255,255,255,0.08)",
      "--border-accent": "rgba(255,77,58,0.3)",
    },
  },
  {
    name: "neural", label: "Neural", swatchBg: "#071512", swatchBorder: "#61f2c2",
    webglBg: [0.027, 0.082, 0.071], webglBlob: [0.055, 0.19, 0.15],
    vars: {
      "--bg": "#071512", "--surface": "#071512", "--surface-lo": "#0d201c", "--surface-mid": "#122b25",
      "--surface-hi": "#19382f", "--surface-top": "#21473c", "--surface-low": "#040d0b",
      "--primary": "#61f2c2", "--primary-dim": "#a5f8dc", "--primary-ctr": "#32c99b",
      "--secondary": "#b9a7ff", "--secondary-light": "#d4caff", "--text": "#effbf7",
      "--text-muted": "#c0d9d1", "--text-dim": "#829e94", "--border": "rgba(163,244,216,0.1)",
      "--border-accent": "rgba(97,242,194,0.32)",
    },
  },
  {
    name: "tide", label: "Tidal", swatchBg: "#0a1422", swatchBorder: "#67c9ff",
    webglBg: [0.035, 0.067, 0.12], webglBlob: [0.08, 0.16, 0.28],
    vars: {
      "--bg": "#0a1422", "--surface": "#0a1422", "--surface-lo": "#101e30", "--surface-mid": "#172a40",
      "--surface-hi": "#203750", "--surface-top": "#2b4661", "--surface-low": "#060c15",
      "--primary": "#67c9ff", "--primary-dim": "#a4e0ff", "--primary-ctr": "#369bd1",
      "--secondary": "#83e0cf", "--secondary-light": "#b6f1e7", "--text": "#f1f7ff",
      "--text-muted": "#c1d5e8", "--text-dim": "#859db6", "--border": "rgba(151,205,255,0.11)",
      "--border-accent": "rgba(103,201,255,0.34)",
    },
  },
  {
    name: "orbit", label: "Orbit", swatchBg: "#151021", swatchBorder: "#c2a3ff",
    webglBg: [0.075, 0.043, 0.13], webglBlob: [0.17, 0.09, 0.29],
    vars: {
      "--bg": "#151021", "--surface": "#151021", "--surface-lo": "#1e1730", "--surface-mid": "#2a2041",
      "--surface-hi": "#382a54", "--surface-top": "#47366a", "--surface-low": "#0d0a15",
      "--primary": "#c2a3ff", "--primary-dim": "#ddcaff", "--primary-ctr": "#9a78df",
      "--secondary": "#ffb68e", "--secondary-light": "#ffd5bd", "--text": "#f8f3ff",
      "--text-muted": "#d9cde9", "--text-dim": "#a79aba", "--border": "rgba(194,163,255,0.11)",
      "--border-accent": "rgba(194,163,255,0.34)",
    },
  },
];

export const heroColors: { bg: [number, number, number]; blob: [number, number, number] } = {
  bg: [...themes[0].webglBg], blob: [...themes[0].webglBlob],
};

export function applyTheme(theme: Theme): void {
  const root = document.documentElement.style;
  for (const [key, value] of Object.entries(theme.vars)) root.setProperty(key, value);
  heroColors.bg = [...theme.webglBg];
  heroColors.blob = [...theme.webglBlob];
}
