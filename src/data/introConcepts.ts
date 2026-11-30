export interface IntroVariant {
  id: string;
  label: string;
  theme: number;
}

export interface IntroConcept {
  id: string;
  name: string;
  family: string;
  description: string;
  html: string;
  previewImage: string;
  portfolioTheme: number;
  variants: IntroVariant[];
}

const root = "/intro-showcase/stitch_portfolio_intro_concepts_showcase/";

export const introConcepts: IntroConcept[] = [
  {
    id: "neural-systems",
    name: "Neural Systems",
    family: "Generative Concept 01",
    description: "A living network of nodes and links reacts to the pointer behind a typographic portfolio opening.",
    html: root + "immersive_interactive_portfolio_intros_5_generative_concepts/code.html",
    previewImage: "thumbs/intro-neural.svg",
    portfolioTheme: 2,
    variants: [
      { id: "cybernetic-neural", label: "Cybernetic Neural", theme: 0 },
      { id: "ascii-phosphor", label: "ASCII Phosphor", theme: 1 },
      { id: "chromatic-warp", label: "Chromatic Warp", theme: 2 },
      { id: "liquid-terrain", label: "Liquid Terrain", theme: 3 },
      { id: "magnetic-monolith", label: "Magnetic Monolith", theme: 4 },
    ],
  },
  {
    id: "field-forms",
    name: "Field Forms",
    family: "Generative Concept 02",
    description: "An autonomous particle field frames a quiet, editorial hero and a set of spectral modes.",
    html: root + "immersive_portfolio_intros_5_new_generative_themes/code.html",
    previewImage: "thumbs/intro-field.svg",
    portfolioTheme: 2,
    variants: [
      { id: "solar-plasma", label: "Solar Plasma", theme: 0 },
      { id: "synth-horizon", label: "Synth Horizon", theme: 1 },
      { id: "cyber-calligraphy", label: "Cyber Calligraphy", theme: 2 },
    ],
  },
  {
    id: "spatial-dynamics",
    name: "Spatial Dynamics",
    family: "Generative Concept 03",
    description: "A navigable spatial instrument surrounds the intro with orbital rings and a live particle field.",
    html: root + "immersive_portfolio_intros_chrono_lattice_ferrofluid_themes/code.html",
    previewImage: "thumbs/intro-spatial.svg",
    portfolioTheme: 1,
    variants: [
      { id: "chrono-lattice", label: "Chrono Lattice", theme: 0 },
      { id: "dark-matter", label: "Dark Matter", theme: 1 },
      { id: "aurora-plasma", label: "Aurora Plasma", theme: 2 },
      { id: "ferrofluid", label: "Ferrofluid", theme: 3 },
    ],
  },
  {
    id: "quantum-states",
    name: "Quantum States",
    family: "Generative Concept 04",
    description: "A kinetic field of particles and geometric states pairs with an oversized editorial headline.",
    html: root + "immersive_portfolio_intros_quantum_monolithic_themes/code.html",
    previewImage: "thumbs/intro-quantum.svg",
    portfolioTheme: 1,
    variants: [
      { id: "superposition", label: "Superposition", theme: 0 },
      { id: "mycelium", label: "Mycelium", theme: 1 },
      { id: "mercury", label: "Mercury", theme: 2 },
      { id: "kanji-rain", label: "Kanji Rain", theme: 3 },
    ],
  },
  {
    id: "nebula-singularity",
    name: "Nebula & Singularity",
    family: "Generative Concept 05",
    description: "Five cosmic scenes build the opening around luminous particles, prisms and an event horizon.",
    html: root + "immersive_portfolio_intros_nebula_singularity_themes/code.html",
    previewImage: "thumbs/intro-nebula.svg",
    portfolioTheme: 0,
    variants: [
      { id: "cybernetic-nebula", label: "Cybernetic Nebula", theme: 0 },
      { id: "gravitational-singularity", label: "Gravitational Singularity", theme: 1 },
      { id: "chromatic-prism-array", label: "Chromatic Prism Array", theme: 2 },
      { id: "hypertopological-lattice", label: "Hyper-topological Lattice", theme: 3 },
      { id: "superluminal-raymarch", label: "Superluminal Raymarch", theme: 4 },
    ],
  },
];

export function findIntroVariant(id: string | null | undefined) {
  if (!id) return undefined;
  for (const concept of introConcepts) {
    const variant = concept.variants.find((item) => item.id === id);
    if (variant) return { concept, variant };
  }
  return undefined;
}
