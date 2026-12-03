export type ProjectCategory = "fullstack" | "frontend" | "creative";
export type ProjectStatus = "live" | "production" | "prototype";

export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  image: string;
  imageAlt: string;
  /**
   * Optional muted screen-capture (webp/mp4) shown on card hover/focus as a
   * live demo reel. Falls back to the static `image` when absent or under
   * reduced-motion. Drop captures in /public/thumbs and set e.g.
   * `preview: "thumbs/constellations-preview.webm"`.
   */
  preview?: string;
  tagA: string;
  tagB: string;
  categories: ProjectCategory[];
  featured?: boolean;
  year: string;
  role: string;
  status: ProjectStatus;
  metric?: string;
  technologies: string[];
  highlights: string[];
  caseStudy?: { challenge: string; approach: string; result: string };
  live?: string;
  code?: string;
  additionalCode?: { label: string; url: string }[];
  grayscale?: boolean;
}

export const projects: Project[] = [
  {
    id: "butterfly-bloom",
    title: "Butterfly Bloom",
    shortDesc: "Living SVG sanctuary with real-time flight simulation & generative audio.",
    description:
      "Interactive butterfly sanctuary featuring an organic SVG flight layer, metamorphosis timeline, habitat garden simulator, and an algorithmic generative ambient soundscape.",
    image: "thumbs/butterflies.jpg",
    imageAlt: "Butterfly Bloom — living meadow hero",
    tagA: "Creative Dev",
    tagB: "Interactive SVG",
    categories: ["frontend", "creative"],
    featured: true,
    year: "2026",
    role: "Lead Creative Technologist",
    status: "live",
    metric: "Flight simulation · generative audio",
    technologies: ["React", "TypeScript", "Web Audio API", "SVG Morphing", "Tailwind CSS"],
    highlights: [
      "Procedural flocking algorithms and Bezier flight trajectory calculations.",
      "Custom Web Audio API synthesizer generating dynamic biophilic ambient tones.",
      "Interactive 4-stage metamorphosis timeline with fluid micro-animations.",
      "Flight movement is built without a separate physics engine."
    ],
    caseStudy: {
      challenge: "Make an educational butterfly sanctuary feel alive without turning it into a passive animation.",
      approach: "I built procedural flight paths, an interactive metamorphosis timeline, a habitat garden, and a synthesized Web Audio soundscape around direct visitor input.",
      result: "Visitors can explore species, shape a habitat, and experience the lifecycle through interaction. The live demo and source show the complete implementation."
    },
    live: "https://butterflies.vercel.app/",
    code: "https://github.com/Me-FoxXY/Butterflies",
  },
  {
    id: "constellation",
    title: "Constellation",
    shortDesc: "WebGL planetarium rendering ~119k real stars via custom GPU shaders.",
    description:
      "A cinematic WebGL planetarium rendering ~119k real HYG-catalog stars, temperature-coloured via custom GPU vertex/fragment shaders, with scroll-driven cinematic tour navigation.",
    image: "thumbs/constellations.jpg",
    imageAlt: "Constellation — cinematic night-sky hero",
    tagA: "WebGL / 3D",
    tagB: "Custom Shaders",
    categories: ["frontend", "creative"],
    featured: false,
    year: "2026",
    role: "Graphics & Frontend Engineer",
    status: "live",
    metric: "119,000+ Real Catalog Stars",
    technologies: ["Three.js", "GLSL Shaders", "TypeScript", "HYG Astronomical Data", "Vite"],
    highlights: [
      "Custom GLSL point-sprite shaders computing blackbody radiation temperature colors.",
      "Optimized binary point-cloud buffer geometry for dense star rendering.",
      "Smooth quaternion-interpolated camera choreography along constellation paths.",
      "Real-time celestial coordinate search and interactive magnitude filtering."
    ],
    live: "https://constellations-gold.vercel.app/",
    code: "https://github.com/Me-FoxXY/Constellations",
  },
  {
    id: "discord-community-platform",
    title: "Discord Community Platform",
    shortDesc: "A multi-server home for community storefronts, member perks and trusted operations.",
    description: "A Discord connected platform for community-owned storefronts, UPI checkout, staff workflows and recoverable role delivery. Each server manages its own products, staff and settings, while onboarding and public discovery remain approval based.",
    image: "thumbs/discord-community-platform.svg",
    imageAlt: "Illustration of the Discord Community Platform review and role delivery workflow",
    tagA: "Full Stack",
    tagB: "Discord Platform",
    categories: ["fullstack"],
    featured: true,
    year: "2026",
    role: "Full Stack Developer",
    status: "prototype",
    metric: "Manual Verification · Recoverable Delivery",
    technologies: ["Next.js 15", "TypeScript", "Discord OAuth", "PostgreSQL", "Prisma"],
    highlights: [
      "Isolated storefront, products, coupons, orders, staff and settings per Discord server.",
      "Community hosted bot workers keep Discord bot tokens out of the website.",
      "Manual payment review is saved before role assignment, with retryable delivery failures.",
      "Approval based onboarding and reviewed community discovery."
    ],
    caseStudy: {
      challenge: "Community perks often span disconnected payment evidence, staff decisions, and Discord role changes.",
      approach: "I separated storefront data by server, kept bot tokens with community-hosted workers, and recorded manual payment approval before attempting role delivery.",
      result: "The prototype keeps payment review and role delivery as distinct, traceable states; staff can retry failed delivery. The repository documents the operational boundaries."
    },
    code: "https://github.com/Me-FoxXY/Discord-Community-Platform",
  },
  {
    id: "virtual-atham",
    title: "Virtual Atham",
    shortDesc: "One community pookkalam, painted together through a Discord bot and a shared 3D canvas.",
    description: "Virtual Atham brings the community around one collaborative Onam pookkalam. Members can colour petals through guided Discord slash commands, or sign in on the shared web canvas, choose a flower colour and add a confirmed petal. The bot renders updated images while the web experience presents the shared artwork as a live 3D scene.",
    image: "thumbs/virtual-atham-pookkalam.svg",
    imageAlt: "Virtual Atham collaborative pookkalam preview",
    tagA: "Community Project",
    tagB: "Discord + Shared Canvas",
    categories: ["fullstack", "creative"],
    year: "2026",
    role: "Bot Developer",
    status: "live",
    metric: "One community · one shared pookkalam",
    technologies: ["TypeScript", "Discord Interactions", "React", "Three.js", "React Three Fiber", "Prisma", "PostgreSQL", "Vercel"],
    highlights: [
      "Discord slash commands and buttons let members collaboratively colour petals.",
      "A serverless interaction endpoint and custom image renderer update the bot's shared pookkalam.",
      "The companion web canvas uses Discord sign-in, confirmed contributions and shared server-backed state.",
      "The same floral artwork is presented as an interactive 3D scene on the web."
    ],
    live: "https://virtual-pookkalam-gray.vercel.app/",
    code: "https://github.com/Me-FoxXY/Discord-Pookkalam-Bot",
    additionalCode: [{ label: "Shared canvas source", url: "https://github.com/Me-FoxXY/virtual-pookkalam" }],
  },
  {
    id: "cosmic-observatory",
    title: "Cosmic Observatory",
    shortDesc: "Explore a 3D solar system, investigate distant worlds and record discoveries.",
    description: "An interactive astronomy atlas that takes visitors from a 3D solar-system overview to planetary surfaces, guided tours and a world builder, with a local journal for discoveries.",
    image: "thumbs/cosmic-observatory.jpg",
    imageAlt: "Cosmic Observatory solar system view",
    tagA: "Interactive 3D",
    tagB: "Astronomy",
    categories: ["frontend", "creative"],
    year: "2026",
    role: "Creative Developer",
    status: "live",
    metric: "Planetary Explorer & World Builder",
    technologies: ["React", "TypeScript", "Three.js", "TanStack Start", "WebGL"],
    highlights: [
      "Orbit and zoom around the solar system, then inspect planetary surfaces, atmospheres and moons.",
      "Guided tours, missions and a discovery journal support structured exploration.",
      "A world builder lets visitors experiment with planetary conditions."
    ],
    live: "https://stellar-journal-voyage.vercel.app/",
    code: "https://github.com/Me-FoxXY/stellar-journal-voyage",
  },
  {
    id: "etere-fashion-commerce",
    title: "ÉTÈRE",
    shortDesc: "An editorial fashion showroom connected to the catalogue and atelier behind it.",
    description: "A fashion-commerce portfolio pairing a customer showroom with an operations studio. Visitors discover garments through a proportion map, compose saved looks and follow simulated invoice orders; staff manage catalogue, stock and fulfillment in the Atelier.",
    image: "thumbs/etere-cover.svg",
    imageAlt: "ÉTÈRE editorial fashion proportion map artwork",
    tagA: "Commerce Platform",
    tagB: "Showroom & Operations",
    categories: ["fullstack", "frontend"],
    year: "2026",
    role: "Full Stack Developer",
    status: "prototype",
    metric: "Customer Showroom + Atelier Studio",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Prisma", "PostgreSQL"],
    highlights: [
      "A proportion map and garment dossiers shape the customer discovery flow.",
      "Saved looks, cart, checkout and order tracking connect through a single purchase journey.",
      "Atelier Studio handles catalogue publishing, stock movements, staff permissions and fulfillment history.",
      "Purchases and payments are simulated; the public deployment is still pending."
    ],
  },
  {
    id: "noir-ledger",
    title: "Noir Ledger",
    shortDesc: "An offline-first Android finance tracker with budgets, privacy and dependable backups.",
    description: "A native Android expense tracker for recording income and spending, managing accounts and budgets, reviewing exact totals and keeping a personal financial journal available without a network connection.",
    image: "thumbs/noir-ledger-dashboard.png",
    imageAlt: "Noir Ledger home dashboard design",
    tagA: "Android App",
    tagB: "Offline-first Finance",
    categories: ["frontend", "fullstack"],
    featured: true,
    year: "2026",
    role: "Android Developer",
    status: "prototype",
    metric: "Offline-first · No Account Required",
    technologies: ["Kotlin", "Jetpack Compose", "Room", "DataStore", "Android Biometric APIs"],
    highlights: [
      "Transactions, accounts, transfers, categories and monthly budgets are stored locally.",
      "Charts use exact integer minor-unit calculations for financial totals.",
      "CSV and PDF export plus encrypted JSON backup and restore support data portability.",
      "Biometric or device-credential app lock is available; app lock does not encrypt the Room database."
    ],
    caseStudy: {
      challenge: "Keep a personal ledger useful without an account or network connection while preserving exact totals and portable data.",
      approach: "I used Room for local records, integer minor units for calculations, and Android's document picker for CSV, PDF, and passphrase-protected JSON backup and restore.",
      result: "The native Android app supports offline budgeting and data export. App lock protects access to the UI; the Room database itself is not encrypted. Physical-device visual and accessibility review is still pending."
    },
  },
  {
    id: "bike-price-tracker",
    title: "Bike Price Tracker",
    shortDesc: "A full-stack Android tracker for real bike & car prices, with on-road estimates by state.",
    description:
      "A vehicle price tracker for bikes and cars: a seeded catalogue with daily real-price scraping, plus client-side on-road price estimates from a per-state road-tax model. A Kotlin Android client backed by a Cloudflare Workers + D1 API and TypeScript scrapers.",
    image: "thumbs/bike-price-tracker.svg",
    imageAlt: "Bike Price Tracker — price trend preview",
    tagA: "Full Stack",
    tagB: "Android + Workers API",
    categories: ["fullstack", "frontend"],
    year: "2026",
    role: "Full Stack Developer",
    status: "prototype",
    metric: "In progress · Bikes & cars",
    technologies: ["Kotlin", "Jetpack Compose", "Cloudflare Workers", "D1 (SQLite)", "TypeScript"],
    highlights: [
      "Kotlin Android client backed by a Cloudflare Workers + D1 API and TypeScript scrapers.",
      "Hand-seeded SQL-migration catalogue of bikes and cars; a weekly crawl discovers new models.",
      "Real on-road prices scraped on demand and via a daily cron (BikeWale / CarWale).",
      "Client-side on-road price estimates from a per-state road-tax model.",
    ],
    code: "https://github.com/Me-FoxXY/Bike-price-tracker",
  },
];

export interface Filter {
  label: string;
  value: "all" | ProjectCategory;
}

export const filters: Filter[] = [
  { label: "All Projects", value: "all" },
  { label: "Full Stack", value: "fullstack" },
  { label: "Frontend & UI", value: "frontend" },
  { label: "Creative & 3D", value: "creative" },
];
