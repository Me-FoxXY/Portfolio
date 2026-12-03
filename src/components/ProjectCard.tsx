import React, { useRef } from "react";
import type { Project, ProjectCategory } from "../data/projects";
import { useInView } from "../hooks/useInView";
import { prefersReducedMotion } from "../lib/motion";

interface ProjectCardProps {
  project: Project;
  activeFilter: "all" | ProjectCategory;
  searchQuery?: string;
  onOpenDetails: (project: Project) => void;
  index: number;
}

export default function ProjectCard({
  project,
  activeFilter,
  searchQuery = "",
  onOpenDetails,
  index,
}: ProjectCardProps) {
  const [inViewRef, inView] = useInView<HTMLElement>();
  const cardRef = useRef<HTMLDivElement>(null);

  // Determine if hidden by category filter or search query
  const matchesCategory =
    activeFilter === "all" || project.categories.includes(activeFilter);
  const q = searchQuery.toLowerCase().trim();
  const matchesSearch =
    !q ||
    project.title.toLowerCase().includes(q) ||
    project.description.toLowerCase().includes(q) ||
    project.technologies.some((t) => t.toLowerCase().includes(q)) ||
    project.tagA.toLowerCase().includes(q) ||
    project.tagB.toLowerCase().includes(q);

  const isVisible = matchesCategory && matchesSearch;

  // Dynamic mouse spotlight glow
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const statusLabel =
    project.status === "live"
      ? "Live"
      : project.status === "production"
      ? "Production"
      : "Prototype";

  const num = String(index + 1).padStart(2, "0");

  // Live preview reel: only when a capture exists and motion is allowed.
  const videoRef = useRef<HTMLVideoElement>(null);
  const showPreview = Boolean(project.preview) && !prefersReducedMotion();
  const playPreview = () => videoRef.current?.play().catch(() => {});
  const pausePreview = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <article
      ref={inViewRef}
      className={
        `bento-card-wrap reveal-section ${
          project.featured ? "bento-featured" : "bento-standard"
        }` +
        (inView ? " is-revealed" : "") +
        (!isVisible ? " is-filtered" : "")
      }
    >
      <div
        ref={cardRef}
        className="bento-card spotlight-card hov"
        onMouseMove={handleMouseMove}
        onMouseEnter={showPreview ? playPreview : undefined}
        onMouseLeave={showPreview ? pausePreview : undefined}
        onFocusCapture={showPreview ? playPreview : undefined}
        onBlurCapture={showPreview ? pausePreview : undefined}
        onClick={() => onOpenDetails(project)}
      >
        {/* Spotlight Glow Highlight */}
        <div className="spotlight-glow" />

        {/* Card Header Info */}
        <div className="bento-top-row">
          <div className="bento-index-group">
            <span className="bento-num">{num}</span>
            <span className={`status-pill status-${project.status}`}>
              <span className="status-dot" />
              {statusLabel}
            </span>
          </div>

          <div className="bento-meta-tags">
            <span className="bento-year">{project.year}</span>
          </div>
        </div>

        {/* Thumbnail Preview Area */}
        <div className="bento-thumb-container">
          <div className={"bento-thumb" + (project.grayscale ? " is-grayscale" : "")}>
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            {showPreview && (
              <video
                ref={videoRef}
                className="bento-thumb-video"
                src={project.preview}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
              />
            )}
            <div className="bento-thumb-overlay" />
          </div>

          {project.metric && (
            <div className="bento-metric-badge">
              <span className="metric-icon">✦</span>
              <span>{project.metric}</span>
            </div>
          )}

          <div className="bento-hover-prompt">
            <span>Explore Case Study ↗</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="bento-content">
          <div className="bento-title-row">
            <h3 className="bento-title">{project.title}</h3>
            <span className="bento-role">{project.role}</span>
          </div>

          <p className="bento-desc">{project.shortDesc || project.description}</p>

          {/* Tech tags preview */}
          <div className="bento-tech-cloud">
            {project.technologies.slice(0, project.featured ? 5 : 4).map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
            {project.technologies.length > (project.featured ? 5 : 4) && (
              <span className="tech-badge tech-badge-more">
                +{project.technologies.length - (project.featured ? 5 : 4)}
              </span>
            )}
          </div>

          {/* Bottom Actions Row */}
          <div className="bento-bottom-row">
            <button
              type="button"
              className="bento-detail-trigger hov"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetails(project);
              }}
            >
              <span>Case Study</span>
              <span className="arr">→</span>
            </button>

            <div className="bento-action-links" onClick={(e) => e.stopPropagation()}>
              {project.code && (
                <a
                  className="proj-link hov"
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View source code for ${project.title}`}
                >
                  Code <span className="arr">↗</span>
                </a>
              )}
              {project.additionalCode?.map((source) => (
                <a key={source.url} className="proj-link hov" href={source.url} target="_blank" rel="noopener noreferrer" aria-label={`${source.label} for ${project.title}`}>
                  {source.label} <span className="arr">↗</span>
                </a>
              ))}
              {project.live && (
                <a
                  className="proj-link is-primary hov"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open live demo of ${project.title}`}
                >
                  Live <span className="arr">↗</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
