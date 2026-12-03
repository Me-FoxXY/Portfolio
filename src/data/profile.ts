/**
 * Single source of truth for contact + profile links, so the nav, contact
 * section and command palette never drift apart.
 */
export const profile = {
  name: "Rahul R.M.",
  email: "rmrahul735@gmail.com",
  github: "https://github.com/Me-FoxXY",
  githubUsername: "Me-FoxXY",

  // TODO(rahul): replace with your real LinkedIn profile URL
  // (e.g. https://www.linkedin.com/in/rahul-rm). Until then it is hidden
  // from the UI by `linkedinReady` below rather than shipping a dead link.
  linkedin: "https://www.linkedin.com/in/your-handle",

  // TODO(rahul): replace with your real Instagram URL, then flip
  // `instagramReady` below. Hidden until then rather than a dead link.
  instagram: "https://www.instagram.com/your-handle",

  // Drop your CV at public/downloads/rahul-rm-resume.pdf, then flip
  // `resumeReady` to true to surface the download in the nav, contact
  // section and command palette.
  resume: "/downloads/rahul-rm-resume.pdf",
} as const;

/** Flip to true once a real LinkedIn URL is set above. */
export const linkedinReady = false;

/** Flip to true once a real Instagram URL is set above. */
export const instagramReady = false;

/** Flip to true once public/downloads/rahul-rm-resume.pdf exists. */
export const resumeReady = false;
