/**
 * Single source of truth for contact + profile links, so the nav, contact
 * section and command palette never drift apart.
 */
export const profile = {
  name: "Rahul R.M.",
  email: "rmrahul735@gmail.com",
  github: "https://github.com/Me-FoxXY",
  githubUsername: "Me-FoxXY",
  currentProject: {
    name: "Kinetic Vehicle Lab",
    repo: "kinetic-vehicle-lab",
    url: "https://github.com/Me-FoxXY/kinetic-vehicle-lab",
    description: "A physics-driven 3D engine and vehicle simulator with live telemetry, a dyno, and an interactive workshop.",
    stack: "Three.js · WebGL · vehicle simulation",
  },

  linkedin: "https://www.linkedin.com/in/rahul-r-m-as4548/",

  instagram: "https://instagram.com/rx_hul_r_m",

  // Drop your CV at public/downloads/rahul-rm-resume.pdf, then flip
  // `resumeReady` to true to surface the download in the nav, contact
  // section and command palette.
  resume: "/downloads/rahul-rm-resume.pdf",
} as const;

export const linkedinReady = true;

export const instagramReady = true;

/** Flip to true once public/downloads/rahul-rm-resume.pdf exists. */
export const resumeReady = false;
