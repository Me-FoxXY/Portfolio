export type ProjectCategory = "fullstack" | "frontend" | "creative" | "cv";
export type ProjectStatus = "live" | "production" | "prototype";

export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  image: string;
  imageAlt: string;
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
  live?: string;
  code?: string;
  grayscale?: boolean;
}

// Abstract placeholder art for projects without hosted screenshot
const ART_SKILLHANCE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDerZmSeTMrviWBlCR9yAlEwcREOE-Rgwu-873e13FRbVBY_LwyggHfXASUCWcQSWNy6n6NQ_R6JtTsbgpaifoGFvT6CWbGihgc9BGvgseR3F5NqBjftM3HA6ju0gE3m7Zt6yWVfba4QY52tDNXS5i50LeilT4Sc-4BPE-LWYcXQTpHOFz-kUvr53txZT2zWOEwhoPpDznk8J91Mn3KD7JN7yd4AnO1gRpM6ybIwM1FA3KJYTzCKct_3JzDuoG7Qmcy3ZlMwbqUeJY3";
const ART_MEDICORE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDlZ35sD1-guISflDLtKA6yjH4zHyLhM8J8KOuyyeFZ2YSunj3KveFnvJ5hIzcHohyBvkr42D5NJTPYHcvzsV3PrdQrrDKcIQ3bByI8zpLLz9skctVizsujH71IJw4Ti_CQYmRyuAZ9dIosDyk7wcc09OA26fwVk-8kzVTRBUkgeo_vztbzkHmz0AIuHuqki4QUY6j7E5C2E-3GvWH0G9D_89CebdAjrr_KQtjb7xaZT49apt3bJZHbZvg6pjAwgDZNn_-DVBdHmnVC";
const ART_GESTURE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDAZ-DpXNM95w-cDQea3QnUq3riMflWFhj3wbk33pmORyjq-osnVge3vGWDUwfpc1gA76EhSOeAUvLllKf72sWKWm8vKZPOTxE5JQjRpYj0DVgvNsFnD4UhXH-nrsPvS_40yKWbBUmPxQLqKRcbssUuer2f7xhR3qzityAGaHcohaxTGbJ7Z_B0FqP5lkpsV1cE30V9GFpczFFwBoM-b02N-dOJD8olN2dGhKHLlgjw6rgyD-2lgJw9YmEGl-y6-rWkQF6jz5IQyjFX";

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
    metric: "60 FPS Organic Flight Paths",
    technologies: ["React", "TypeScript", "Web Audio API", "SVG Morphing", "Tailwind CSS"],
    highlights: [
      "Procedural flocking algorithms and Bezier flight trajectory calculations.",
      "Custom Web Audio API synthesizer generating dynamic biophilic ambient tones.",
      "Interactive 4-stage metamorphosis timeline with fluid micro-animations.",
      "Zero external physics library dependencies for lightweight sub-50ms paint."
    ],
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
    featured: true,
    year: "2026",
    role: "Graphics & Frontend Engineer",
    status: "live",
    metric: "119,000+ Real Catalog Stars",
    technologies: ["Three.js", "GLSL Shaders", "TypeScript", "HYG Astronomical Data", "Vite"],
    highlights: [
      "Custom GLSL point-sprite shaders computing blackbody radiation temperature colors.",
      "Optimized binary point-cloud buffer geometry achieving solid 60 FPS rendering.",
      "Smooth quaternion-interpolated camera choreography along constellation paths.",
      "Real-time celestial coordinate search and interactive magnitude filtering."
    ],
    live: "https://constellations-gold.vercel.app/",
    code: "https://github.com/Me-FoxXY/Constellations",
  },
  {
    id: "verdanta",
    title: "Verdanta",
    shortDesc: "Nature-inspired Discord perks marketplace with OAuth checkout & anti-fraud queue.",
    description:
      "A nature-themed Discord perks store featuring Discord OAuth2 checkout, a manual UPI QR payment flow, and an administrative approval queue with UTR duplicate detection.",
    image: "thumbs/verdanta.jpg",
    imageAlt: "Verdanta — Discord perks storefront hero",
    tagA: "Full Stack",
    tagB: "Next.js 15",
    categories: ["fullstack"],
    year: "2025",
    role: "Full Stack Developer",
    status: "live",
    metric: "Instant Discord Role Delivery",
    technologies: ["Next.js", "React", "Discord API", "Tailwind CSS", "PostgreSQL"],
    highlights: [
      "Discord OAuth2 single sign-on with automatic guild membership verification.",
      "Custom UPI QR payment pipeline with real-time UTR transaction duplicate filtering.",
      "Protected admin moderation portal for instant perk activation and audit logging.",
      "Responsive glassmorphic UI with emerald aesthetic and micro-interactions."
    ],
    live: "https://discord-package-amber.vercel.app/",
    code: "https://github.com/Me-FoxXY/Discord-Package",
  },
  {
    id: "skillhance",
    title: "Skillhance LMS",
    shortDesc: "Enterprise training analytics dashboard with dynamic reporting and progress tracking.",
    description:
      "Interactive enterprise training management platform delivering deep performance analytics, curriculum progress visualizations, and automated compliance tracking.",
    image: ART_SKILLHANCE,
    imageAlt: "Skillhance — training management dashboard",
    tagA: "Enterprise Platform",
    tagB: "Analytics Suite",
    categories: ["fullstack"],
    year: "2025",
    role: "Frontend Architect",
    status: "production",
    metric: "Multi-tenant Enterprise Flow",
    technologies: ["React", "TypeScript", "Chart.js", "REST APIs", "Tailwind CSS"],
    highlights: [
      "Real-time learner analytics dashboards with multi-tier organization drilldowns.",
      "Modular course authoring interface with rich media embedding and quizzes.",
      "Automated PDF certificate generator and compliance progress tracker.",
      "Role-based access control with granular instructor and admin permissions."
    ],
  },
  {
    id: "medicore",
    title: "MediCore HIS",
    shortDesc: "Hospital Information System for unified patient records & clinical workflows.",
    description:
      "High-reliability hospital information system providing streamlined patient records, clinical section configuration, scheduling, and diagnostic imaging integration.",
    image: ART_MEDICORE,
    imageAlt: "MediCore — hospital information system",
    tagA: "Healthcare Platform",
    tagB: "Clinical Workflows",
    categories: ["frontend", "fullstack"],
    year: "2025",
    role: "Senior Frontend Engineer",
    status: "production",
    metric: "HIPAA Compliant Workflows",
    technologies: ["Angular", "TypeScript", "RxJS", "SCSS", "DICOM / HL7"],
    highlights: [
      "Ultra-responsive electronic health record (EHR) forms with dynamic validation.",
      "Interactive appointment scheduler and clinical doctor consultation queue.",
      "Custom section configuration system for multi-specialty departmental forms.",
      "Built with strict accessibility, high contrast themes, and keyboard navigation."
    ],
    grayscale: true,
  },
  {
    id: "hand-gesture-mouse",
    title: "Hand Gesture Mouse",
    shortDesc: "Touchless cursor control via real-time computer vision and hand landmark tracking.",
    description:
      "Converts natural hand gestures to precise desktop cursor controls and click actions using advanced browser-based computer vision and neural landmark detection.",
    image: ART_GESTURE,
    imageAlt: "Hand Gesture Mouse — computer-vision interaction",
    tagA: "Experimental Interaction",
    tagB: "Computer Vision",
    categories: ["cv", "creative"],
    year: "2024",
    role: "ML / CV Engineer",
    status: "prototype",
    metric: "Sub-20ms Gesture Latency",
    technologies: ["Python", "OpenCV", "MediaPipe", "NumPy", "PyAutoGUI"],
    highlights: [
      "21-point hand landmark estimation running in real-time on standard webcams.",
      "Adaptive exponential smoothing algorithm eliminating cursor jitter during gestures.",
      "Multi-gesture mapping: pinch to click, palm raise to scroll, fist to drag.",
      "Calibrated sensitivity zone supporting variable screen resolutions."
    ],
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
  { label: "Computer Vision", value: "cv" },
];
