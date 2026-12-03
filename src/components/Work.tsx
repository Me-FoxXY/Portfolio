import { useState, useMemo, useEffect } from "react";
import { filters, projects, type Project, type ProjectCategory } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import WordReveal from "./WordReveal";
import { useInView } from "../hooks/useInView";
import { OPEN_PROJECT_EVENT } from "./CommandPalette";

/** Selected Projects — Modern Bento Grid with Spotlight Glow, Search & Interactive Case Studies. */
export default function Work() {
  const [activeCategory, setActiveCategory] = useState<"all" | ProjectCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectStyle, setProjectStyle] = useState<"bento" | "editorial" | "gallery">("gallery");
  const [sectionRef, inView] = useInView<HTMLElement>();

  // Let the command palette open a case study by project id.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const match = projects.find((p) => p.id === id);
      if (match) setSelectedProject(match);
    };
    window.addEventListener(OPEN_PROJECT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PROJECT_EVENT, onOpen);
  }, []);

  // Filtered projects count computation
  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const featuredOrder = ["noir-ledger", "butterfly-bloom", "discord-community-platform"];
    return projects.filter((p) => {
      const matchesCat =
        activeCategory === "all" || p.categories.includes(activeCategory);
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        p.tagA.toLowerCase().includes(q) ||
        p.tagB.toLowerCase().includes(q);

      return matchesCat && matchesSearch;
    }).sort((a, b) => {
      const aRank = featuredOrder.indexOf(a.id);
      const bRank = featuredOrder.indexOf(b.id);
      return (aRank === -1 ? featuredOrder.length : aRank) - (bRank === -1 ? featuredOrder.length : bRank);
    });
  }, [activeCategory, searchQuery]);

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: projects.length };
    for (const f of filters) {
      if (f.value === "all") continue;
      counts[f.value] = projects.filter((p) =>
        p.categories.includes(f.value as ProjectCategory)
      ).length;
    }
    return counts;
  }, []);

  return (
    <section
      className={"section reveal-section work-section" + (inView ? " is-revealed" : "")}
      id="work"
      ref={sectionRef}
    >
      <div className="wrap">
        {/* Section Header */}
        <div className="work-header">
          <div className="work-header-left">
            <p className="section-eyebrow">Selected work / 2024–2026</p>
            <h2 className={"section-heading focus-text" + (inView ? " is-in-focus" : "")}>
              <WordReveal words={[{ text: "Featured" }, { text: "Creations" }]} />
            </h2>
          </div>

          <div className="work-header-tools">
            <div className="work-stats-badge">
              <span className="stats-dot" />
              <span className="stats-text">
                Showing <strong>{filteredProjects.length}</strong> of{" "}
                <strong>{projects.length}</strong> Projects
              </span>
            </div>
            <div className="project-view-switch" role="group" aria-label="Project display style">
              <button type="button" aria-pressed={projectStyle === "bento"} className={projectStyle === "bento" ? "is-active" : ""} onClick={() => setProjectStyle("bento")}>Bento</button>
              <button type="button" aria-pressed={projectStyle === "editorial"} className={projectStyle === "editorial" ? "is-active" : ""} onClick={() => setProjectStyle("editorial")}>Editorial</button>
              <button type="button" aria-pressed={projectStyle === "gallery"} className={projectStyle === "gallery" ? "is-active" : ""} onClick={() => setProjectStyle("gallery")}>Gallery</button>
            </div>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="bento-toolbar">
          {/* Search Box */}
          <div className="project-search-wrap">
            <span className="search-icon">🔍︎</span>
            <input
              type="text"
              className="project-search-input"
              placeholder="Search by title, stack (e.g. Three.js, React, Shaders)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search projects"
            />
            {searchQuery && (
              <button
                className="search-clear-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="bento-filters">
            {filters.map((f) => {
              const count = categoryCounts[f.value] ?? 0;
              const isActive = activeCategory === f.value;
              return (
                <button
                  key={f.value}
                  className={
                    "bento-filter-pill hov magnetic" +
                    (isActive ? " is-active" : "")
                  }
                  onClick={() => setActiveCategory(f.value)}
                >
                  <span className="pill-label">{f.label}</span>
                  <span className="pill-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid */}
        {activeCategory === "all" && !searchQuery.trim() && (
          <p className="work-project-intro">Start with three detailed case studies: Noir Ledger, Butterfly Bloom, and Discord Community Platform. Browse the remaining experiments and products below.</p>
        )}
        {filteredProjects.length > 0 ? (
          <div className={`bento-grid${projectStyle === "editorial" ? " project-grid-editorial" : projectStyle === "gallery" ? " project-grid-gallery" : ""}`}>
            {filteredProjects.map((p, idx) => (
              <ProjectCard
                key={p.id}
                project={p}
                index={idx}
                activeFilter={activeCategory}
                searchQuery={searchQuery}
                onOpenDetails={(proj) => setSelectedProject(proj)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-projects-state">
            <div className="empty-icon">📂</div>
            <h3 className="empty-title">No projects found</h3>
            <p className="empty-desc">
              No matching creations found for &quot;{searchQuery}&quot; in this category.
            </p>
            <button
              className="proj-link is-primary hov empty-reset-btn"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("all");
              }}
            >
              Reset Filters & Search
            </button>
          </div>
        )}
      </div>

      {/* Case Study Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
