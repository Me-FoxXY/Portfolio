import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Project } from "../data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLButtonElement>(".modal-close-btn")?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };

    // Lock background scroll
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = origOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const statusLabel =
    project.status === "live"
      ? "Live & Deployed"
      : project.status === "production"
      ? "Production System"
      : "Prototype / R&D";

  const modalContent = (
    <div
      ref={dialogRef}
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-meta-left">
            <span className={`status-pill status-${project.status}`}>
              <span className="status-dot" />
              {statusLabel}
            </span>
            <span className="modal-category-tag">{project.tagA}</span>
            <span className="modal-year-pill">{project.year}</span>
          </div>

          <div className="modal-header-right">
            <span className="modal-esc-hint">Press ESC to close</span>
            <button
              type="button"
              className="modal-close-btn hov"
              onClick={onClose}
              aria-label="Close case study"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="modal-body">
          <div className="modal-grid-layout">
            {/* Left Column: Visual Showcase & Quick Actions */}
            <div className="modal-media-col">
              <div className="modal-hero-frame">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className={"modal-hero-img" + (project.grayscale ? " is-grayscale" : "")}
                />
                <div className="modal-hero-gradient" />
                {project.metric && (
                  <div className="modal-metric-badge">
                    <span className="sparkle">✦</span>
                    <span className="metric-text">{project.metric}</span>
                  </div>
                )}
              </div>

              {/* Quick Spec Matrix */}
              <div className="modal-spec-box">
                <div className="spec-row">
                  <span className="spec-label">Role</span>
                  <span className="spec-value">{project.role}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Timeline</span>
                  <span className="spec-value">{project.year}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Category</span>
                  <span className="spec-value">{project.tagB || project.tagA}</span>
                </div>
              </div>

              {/* Desktop Quick Action Buttons */}
              <div className="modal-desktop-actions">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-btn is-primary hov"
                  >
                    <span>Launch Live Site</span>
                    <span className="arr">↗</span>
                  </a>
                )}
                {project.code && (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-btn is-secondary hov"
                  >
                    <span>View Source Code</span>
                    <span className="arr">↗</span>
                  </a>
                )}
                {project.additionalCode?.map((source) => (
                  <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="modal-action-btn is-secondary hov">
                    <span>{source.label}</span><span className="arr">↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column: Detailed Case Study Content */}
            <div className="modal-info-col">
              <div className="modal-title-group">
                <p className="modal-eyebrow">Case Study & Technical Overview</p>
                <h2 id="modal-project-title" className="modal-title">
                  {project.title}
                </h2>
              </div>

              <div className="modal-section">
                <h3 className="modal-subtitle">Overview</h3>
                <p className="modal-desc">{project.description}</p>
              </div>

              {project.caseStudy && (
                <div className="modal-case-study">
                  <div className="modal-section"><h3 className="modal-subtitle">Challenge</h3><p className="modal-desc">{project.caseStudy.challenge}</p></div>
                  <div className="modal-section"><h3 className="modal-subtitle">My approach</h3><p className="modal-desc">{project.caseStudy.approach}</p></div>
                  <div className="modal-section"><h3 className="modal-subtitle">Result & current status</h3><p className="modal-desc">{project.caseStudy.result}</p></div>
                </div>
              )}

              {project.highlights && project.highlights.length > 0 && (
                <div className="modal-section">
                  <h3 className="modal-subtitle">Key Features & Architecture</h3>
                  <ul className="modal-highlights">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="highlight-item">
                        <span className="highlight-bullet">▹</span>
                        <span className="highlight-text">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="modal-section">
                <h3 className="modal-subtitle">Technologies & Tools</h3>
                <div className="modal-tech-grid">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Mobile Action Buttons */}
              <div className="modal-mobile-actions">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-btn is-primary hov"
                  >
                    <span>Launch Live Site</span>
                    <span className="arr">↗</span>
                  </a>
                )}
                {project.code && (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-action-btn is-secondary hov"
                  >
                    <span>View Source Code</span>
                    <span className="arr">↗</span>
                  </a>
                )}
                {project.additionalCode?.map((source) => (
                  <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="modal-action-btn is-secondary hov">
                    <span>{source.label}</span><span className="arr">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          <div className="modal-footer-tags">
            <span className="tag tag-a">{project.tagA}</span>
            <span className="tag tag-b">{project.tagB}</span>
          </div>

          <div className="modal-footer-right">
            <button
              type="button"
              className="modal-footer-close-btn hov"
              onClick={onClose}
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
