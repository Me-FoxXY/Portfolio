export interface Tech {
  name: string;
  /** Simple Icons slug (https://simpleicons.org). */
  slug: string;
  /** Brand colour hex without the leading #, used for the icon and glow. */
  color: string;
}

/**
 * Rahul's real stack. Logos are served from the Simple Icons CDN
 * (https://cdn.simpleicons.org/<slug>/<hex>) — no bundled assets needed.
 * Near-black brand logos use a white hex so they read on the dark tiles.
 */
export const techStack: Tech[] = [
  { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  { name: "TypeScript", slug: "typescript", color: "3178C6" },
  { name: "HTML5", slug: "html5", color: "E34F26" },
  { name: "CSS", slug: "css", color: "663399" },
  { name: "SCSS", slug: "sass", color: "663399" },
  { name: "React", slug: "react", color: "61DAFB" },
  { name: "Next.js", slug: "nextdotjs", color: "FFFFFF" },
  { name: "Tailwind", slug: "tailwindcss", color: "06B6D4" },
  { name: "Framer", slug: "framer", color: "0055FF" },
  { name: "Blender", slug: "blender", color: "E87D0D" },
  { name: "Node.js", slug: "nodedotjs", color: "5FA04E" },
  { name: "Python", slug: "python", color: "3776AB" },
  { name: "Postgres", slug: "postgresql", color: "4169E1" },
  { name: "Prisma", slug: "prisma", color: "FFFFFF" },
  { name: "Git", slug: "git", color: "F05032" },
];
