import { useEffect, useMemo, useState } from "react";
import { useInView } from "../hooks/useInView";
import WordReveal from "./WordReveal";
import { profile } from "../data/profile";
import {
  fetchUser,
  fetchRepos,
  fetchContributions,
  timeAgo,
  langColor,
  type GitHubUser,
  type Repo,
  type ContribDay,
} from "../lib/github";

const USER = profile.githubUsername;

type Status = "loading" | "ready" | "error";

/** Live GitHub activity — real, dynamic proof of output in the site's palette. */
export default function GitHubActivity() {
  const [sectionRef, inView] = useInView<HTMLElement>();
  const [status, setStatus] = useState<Status>("loading");
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [contrib, setContrib] = useState<ContribDay[] | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    let alive = true;

    (async () => {
      const [u, r] = await Promise.all([
        fetchUser(USER, ctrl.signal),
        fetchRepos(USER, ctrl.signal),
      ]);
      if (!alive) return;
      setUser(u);
      setRepos(r ?? []);
      setStatus(u || (r && r.length) ? "ready" : "error");
    })();

    // Contribution calendar is a best-effort enhancement.
    fetchContributions(USER, ctrl.signal).then((c) => {
      if (alive) setContrib(c);
    });

    return () => {
      alive = false;
      ctrl.abort();
    };
  }, []);

  const data = useMemo(() => {
    const owned = repos
      .filter((r) => !r.fork)
      .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at));

    const langCounts = new Map<string, number>();
    for (const r of owned) {
      if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
    }
    const languages = [...langCounts.entries()].sort((a, b) => b[1] - a[1]);
    const thisYear = new Date().getFullYear();
    const activeThisYear = owned.filter(
      (r) => new Date(r.pushed_at).getFullYear() === thisYear,
    ).length;

    return {
      owned,
      current: owned[0] ?? null,
      recent: owned.slice(1, 7),
      languages,
      langTotal: owned.filter((r) => r.language).length,
      repoCount: user?.public_repos ?? owned.length,
      activeThisYear,
      thisYear,
    };
  }, [repos, user]);

  const rev = inView ? " is-revealed" : "";

  return (
    <section
      className={"section reveal-section" + rev}
      id="activity"
      ref={sectionRef}
    >
      <div className="wrap">
        <div className="gh-header">
          <p className="section-eyebrow">Open Source / Live from GitHub</p>
          <h2 className={"section-heading focus-text" + (inView ? " is-in-focus" : "")}>
            <WordReveal words={[{ text: "What" }, { text: "I'm" }, { text: "building.", className: "accent" }]} />
          </h2>
          <a
            className="gh-profile-link hov"
            href={user?.html_url ?? profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            @{USER} ↗
          </a>
        </div>

        {status === "loading" && (
          <div className="gh-skeleton" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <div className="gh-skel-tile" key={i} />
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="gh-fallback">
            <p>Live GitHub stats are unavailable right now.</p>
            <a
              className="proj-link is-primary hov"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub profile ↗
            </a>
          </div>
        )}

        {status === "ready" && (
          <>
            {/* Output-focused stat row */}
            <div className="gh-stats">
              <Stat value={String(data.repoCount)} label="Public repos" />
              <Stat value={String(data.langTotal ? data.languages.length : 0)} label="Languages" />
              <Stat
                value={data.current ? timeAgo(data.current.pushed_at) : "—"}
                label="Last push"
              />
              <Stat value={`${data.activeThisYear}`} label={`Shipped in ${data.thisYear}`} />
            </div>

            {/* Currently building */}
            {data.current && (
              <a
                className="gh-current hov"
                href={data.current.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="gh-current-badge">
                  <span className="gh-pulse" /> Currently building
                </span>
                <span className="gh-current-name">{data.current.name}</span>
                {data.current.description && (
                  <span className="gh-current-desc">{data.current.description}</span>
                )}
                <span className="gh-current-meta">
                  {data.current.language && (
                    <span className="gh-lang">
                      <span
                        className="gh-lang-dot"
                        style={{ background: langColor(data.current.language) }}
                      />
                      {data.current.language}
                    </span>
                  )}
                  <span className="gh-updated">updated {timeAgo(data.current.pushed_at)}</span>
                </span>
              </a>
            )}

            {/* Language breadth */}
            {data.languages.length > 0 && (
              <div className="gh-langs">
                <div className="gh-lang-bar">
                  {data.languages.map(([lang, n]) => (
                    <span
                      key={lang}
                      className="gh-lang-seg"
                      style={{
                        flexGrow: n,
                        background: langColor(lang),
                      }}
                      title={`${lang} · ${n} repo${n > 1 ? "s" : ""}`}
                    />
                  ))}
                </div>
                <div className="gh-lang-legend">
                  {data.languages.map(([lang, n]) => (
                    <span className="gh-lang" key={lang}>
                      <span className="gh-lang-dot" style={{ background: langColor(lang) }} />
                      {lang} <span className="gh-lang-count">{n}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Recent repositories */}
            {data.recent.length > 0 && (
              <div className="gh-repo-grid">
                {data.recent.map((r) => (
                  <a
                    key={r.id}
                    className="gh-repo-card hov"
                    href={r.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="gh-repo-name">{r.name}</span>
                    <span className="gh-repo-desc">{r.description || "—"}</span>
                    <span className="gh-repo-meta">
                      {r.language && (
                        <span className="gh-lang">
                          <span className="gh-lang-dot" style={{ background: langColor(r.language) }} />
                          {r.language}
                        </span>
                      )}
                      {r.stargazers_count > 0 && (
                        <span className="gh-stars">★ {r.stargazers_count}</span>
                      )}
                      <span className="gh-updated">{timeAgo(r.pushed_at)}</span>
                    </span>
                  </a>
                ))}
              </div>
            )}

            {/* Contribution heatmap (graceful enhancement) */}
            {contrib && contrib.length > 0 && <Heatmap days={contrib} />}
          </>
        )}
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="gh-stat">
      <span className="gh-stat-value">{value}</span>
      <span className="gh-stat-label">{label}</span>
    </div>
  );
}

/** Weekday-aligned contribution grid, recoloured from --primary per level. */
function Heatmap({ days }: { days: ContribDay[] }) {
  const { cells, total } = useMemo(() => {
    const first = new Date(days[0].date);
    const pad = first.getDay(); // 0=Sun → leading blanks so weekdays align
    const blanks: (ContribDay | null)[] = Array.from({ length: pad }, () => null);
    const total = days.reduce((s, d) => s + d.count, 0);
    return { cells: [...blanks, ...days], total };
  }, [days]);

  const bg = (lvl: number) =>
    lvl === 0
      ? "var(--surface-hi)"
      : `color-mix(in srgb, var(--primary) ${20 + lvl * 20}%, transparent)`;

  return (
    <div className="gh-heatmap">
      <div className="gh-heatmap-head">
        <span>{total.toLocaleString()} contributions in the last year</span>
        <span className="gh-heatmap-scale">
          less
          {[0, 1, 2, 3, 4].map((l) => (
            <span key={l} className="gh-heat-cell" style={{ background: bg(l) }} />
          ))}
          more
        </span>
      </div>
      <div className="gh-heatmap-grid" role="img" aria-label={`${total} contributions in the last year`}>
        {cells.map((d, i) =>
          d ? (
            <span
              key={d.date}
              className="gh-heat-cell"
              style={{ background: bg(d.level) }}
              title={`${d.count} on ${d.date}`}
            />
          ) : (
            <span key={`b${i}`} className="gh-heat-cell is-blank" />
          ),
        )}
      </div>
    </div>
  );
}
