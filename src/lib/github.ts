/**
 * Public GitHub data for the live Activity section. No auth, no secrets —
 * the unauthenticated REST API (60 req/hour/IP) is plenty for a portfolio, and
 * responses are cached in sessionStorage so navigation and reloads don't burn
 * the budget. Every fetch degrades gracefully: on error it returns the last
 * good cached payload if present, otherwise null, and the UI adapts.
 */

export interface GitHubUser {
  login: string;
  name: string | null;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
}

export interface Repo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string;
  topics?: string[];
}

export interface ContribDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const TTL_MS = 30 * 60 * 1000; // 30 minutes

/**
 * Fetch JSON with a sessionStorage cache. On any failure, falls back to the
 * cached value (even if stale) so a flaky network never blanks the section.
 */
export async function cachedFetch<T>(
  url: string,
  signal?: AbortSignal,
): Promise<T | null> {
  const key = `gh-cache:${url}`;
  const readCache = (): { t: number; data: T } | null => {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? (JSON.parse(raw) as { t: number; data: T }) : null;
    } catch {
      return null;
    }
  };

  const cached = readCache();
  if (cached && Date.now() - cached.t < TTL_MS) return cached.data;

  try {
    const res = await fetch(url, {
      signal,
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as T;
    try {
      sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), data }));
    } catch {
      /* quota / private mode — ignore, still return fresh data */
    }
    return data;
  } catch {
    // Network error or rate limit → serve stale cache if we have any.
    return cached ? cached.data : null;
  }
}

export function fetchUser(username: string, signal?: AbortSignal) {
  return cachedFetch<GitHubUser>(
    `https://api.github.com/users/${username}`,
    signal,
  );
}

export function fetchRepos(username: string, signal?: AbortSignal) {
  return cachedFetch<Repo[]>(
    `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`,
    signal,
  );
}

/** Contribution calendar (third-party, graceful): absent if it fails. */
export async function fetchContributions(
  username: string,
  signal?: AbortSignal,
): Promise<ContribDay[] | null> {
  const data = await cachedFetch<{ contributions: ContribDay[] }>(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
    signal,
  );
  return data?.contributions ?? null;
}

/** Relative time like "3 days ago" via Intl, tolerant of bad input. */
export function timeAgo(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const diffSec = Math.round((then - Date.now()) / 1000);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 60 * 60 * 24 * 365],
    ["month", 60 * 60 * 24 * 30],
    ["week", 60 * 60 * 24 * 7],
    ["day", 60 * 60 * 24],
    ["hour", 60 * 60],
    ["minute", 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diffSec) >= secs || unit === "minute") {
      return rtf.format(Math.round(diffSec / secs), unit);
    }
  }
  return "just now";
}

/** GitHub language → brand colour, with a neutral fallback. */
export const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  HTML: "#E34C26",
  CSS: "#563D7C",
  SCSS: "#C6538C",
  Kotlin: "#A97BFF",
  Java: "#B07219",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#DEA584",
  Shell: "#89E051",
  C: "#555555",
  "C++": "#F34B7D",
  Vue: "#41B883",
  Svelte: "#FF3E00",
  Dart: "#00B4AB",
  Ruby: "#701516",
  PHP: "#4F5D95",
  GLSL: "#5686A5",
};

export function langColor(lang: string | null): string {
  return (lang && LANGUAGE_COLORS[lang]) || "#8b8b8b";
}
