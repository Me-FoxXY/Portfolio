export interface Theme {
  name: string;
  label: string;
  swatchBg: string;
  swatchBorder: string;
  vars: Record<string, string>;
  webglBg: [number, number, number];
  webglBlob: [number, number, number];
}

/**
 * The four runtime themes. Each overwrites the CSS custom properties on
 * :root and feeds bg/blob colours to the hero WebGL shader.
 */
export const themes: Theme[] = [
  {
    name: "monochrome",
    label: "B&W",
    swatchBg: "#181818",
    swatchBorder: "#ff4d3a",
    webglBg: [0.0706, 0.0706, 0.0706],
    webglBlob: [0.102, 0.102, 0.102],
    vars: {
      "--bg": "#131313",
      "--surface": "#131313",
      "--surface-lo": "#1c1b1b",
      "--surface-mid": "#201f1f",
      "--surface-hi": "#2a2a2a",
      "--surface-top": "#353534",
      "--surface-low": "#0e0e0e",
      "--primary": "#ff4d3a",
      "--primary-dim": "#ffb4a8",
      "--primary-ctr": "#ff5541",
      "--secondary": "#adcfb0",
      "--secondary-light": "#c9ebcb",
      "--text": "#e5e2e1",
      "--text-muted": "#e5beb7",
      "--text-dim": "#969085",
      "--border": "rgba(255,255,255,0.08)",
      "--border-accent": "rgba(255,77,58,0.3)",
    },
  },
  {
    name: "cyberpunk",
    label: "Cyber",
    swatchBg: "#080a14",
    swatchBorder: "#00f0ff",
    webglBg: [0.031, 0.039, 0.078],
    webglBlob: [0.063, 0.082, 0.161],
    vars: {
      "--bg": "#080a14",
      "--surface": "#080a14",
      "--surface-lo": "#101426",
      "--surface-mid": "#151a30",
      "--surface-hi": "#1c223d",
      "--surface-top": "#252d4f",
      "--surface-low": "#05060d",
      "--primary": "#00f0ff",
      "--primary-dim": "#80f8ff",
      "--primary-ctr": "#00c4d1",
      "--secondary": "#ff007f",
      "--secondary-light": "#ff80bf",
      "--text": "#e6f0ff",
      "--text-muted": "#b3c6e6",
      "--text-dim": "#7389b3",
      "--border": "rgba(0,240,255,0.12)",
      "--border-accent": "rgba(0,240,255,0.4)",
    },
  },
  {
    name: "emerald",
    label: "Emerald",
    swatchBg: "#08120d",
    swatchBorder: "#00ff88",
    webglBg: [0.031, 0.071, 0.051],
    webglBlob: [0.063, 0.141, 0.102],
    vars: {
      "--bg": "#08120d",
      "--surface": "#08120d",
      "--surface-lo": "#10241b",
      "--surface-mid": "#163326",
      "--surface-hi": "#1e4533",
      "--surface-top": "#275741",
      "--surface-low": "#040907",
      "--primary": "#00ff88",
      "--primary-dim": "#80ffc4",
      "--primary-ctr": "#00d170",
      "--secondary": "#ffd700",
      "--secondary-light": "#ffe880",
      "--text": "#e6fff2",
      "--text-muted": "#b3e6cd",
      "--text-dim": "#73b392",
      "--border": "rgba(0,255,136,0.12)",
      "--border-accent": "rgba(0,255,136,0.4)",
    },
  },
  {
    name: "sunset",
    label: "Sunset",
    swatchBg: "#120818",
    swatchBorder: "#ff6b35",
    webglBg: [0.071, 0.031, 0.094],
    webglBlob: [0.141, 0.063, 0.188],
    vars: {
      "--bg": "#120818",
      "--surface": "#120818",
      "--surface-lo": "#22102c",
      "--surface-mid": "#30173d",
      "--surface-hi": "#402052",
      "--surface-top": "#522969",
      "--surface-low": "#09040c",
      "--primary": "#ff6b35",
      "--primary-dim": "#ffb59a",
      "--primary-ctr": "#d15222",
      "--secondary": "#c084fc",
      "--secondary-light": "#dfc2fe",
      "--text": "#faeefc",
      "--text-muted": "#e3cbf5",
      "--text-dim": "#b38ccf",
      "--border": "rgba(255,107,53,0.12)",
      "--border-accent": "rgba(255,107,53,0.4)",
    },
  },
];

/**
 * Shared, mutable hero colours read every frame by the imperative WebGL
 * background. The theme switcher updates these in place.
 */
export const heroColors: {
  bg: [number, number, number];
  blob: [number, number, number];
} = {
  bg: [...themes[0].webglBg],
  blob: [...themes[0].webglBlob],
};

export function applyTheme(theme: Theme): void {
  const root = document.documentElement.style;
  for (const [key, value] of Object.entries(theme.vars)) {
    root.setProperty(key, value);
  }
  heroColors.bg = [...theme.webglBg];
  heroColors.blob = [...theme.webglBlob];
}
