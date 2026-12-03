import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { projects } from "../data/projects";
import { profile, linkedinReady, resumeReady } from "../data/profile";
import { applyTheme, themes } from "../theme/themes";
import { scrollToId } from "../lib/motion";

/** Dispatched when a project should open its case-study modal (handled by Work). */
export const OPEN_PROJECT_EVENT = "portfolio-open-project";
/** Dispatched by any visible trigger (e.g. the nav button) to open the palette. */
export const OPEN_CMDK_EVENT = "portfolio-cmdk-open";

interface Command {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Theme" | "Projects" | "Connect";
  keywords?: string;
  run: () => void;
}

const SECTIONS: { id: string; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "intro-lab", label: "Intro Lab" },
  { id: "stack", label: "Stack" },
  { id: "activity", label: "Activity" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

/**
 * ⌘K / Ctrl-K command palette. Keyboard-first way to jump to any section,
 * switch theme, open a project case study or reach out. Reuses the portal +
 * scroll-lock + Escape conventions established by ProjectModal.
 */
export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const commands = useMemo<Command[]>(() => {
    const nav: Command[] = SECTIONS.map((s) => ({
      id: `nav-${s.id}`,
      label: `Go to ${s.label}`,
      hint: "Section",
      group: "Navigate",
      keywords: s.id,
      run: () => scrollToId(s.id),
    }));

    const themeCmds: Command[] = themes.map((t, i) => ({
      id: `theme-${t.name}`,
      label: `Theme — ${t.label}`,
      hint: "Recolour",
      group: "Theme",
      keywords: t.name,
      run: () => {
        applyTheme(themes[i]);
        window.dispatchEvent(new CustomEvent("portfolio-theme-change", { detail: i }));
      },
    }));

    const projCmds: Command[] = projects.map((p) => ({
      id: `proj-${p.id}`,
      label: `Open — ${p.title}`,
      hint: "Case study",
      group: "Projects",
      keywords: `${p.tagA} ${p.tagB} ${p.technologies.join(" ")}`,
      run: () => {
        scrollToId("work");
        window.dispatchEvent(new CustomEvent(OPEN_PROJECT_EVENT, { detail: p.id }));
      },
    }));

    const connect: Command[] = [
      {
        id: "copy-email",
        label: "Copy email address",
        hint: profile.email,
        group: "Connect",
        keywords: "mail contact",
        run: () => void navigator.clipboard?.writeText(profile.email),
      },
      {
        id: "open-github",
        label: "Open GitHub",
        hint: "@Me-FoxXY",
        group: "Connect",
        keywords: "git source code",
        run: () => window.open(profile.github, "_blank", "noopener,noreferrer"),
      },
    ];
    if (linkedinReady) {
      connect.push({
        id: "open-linkedin",
        label: "Open LinkedIn",
        hint: "Profile",
        group: "Connect",
        run: () => window.open(profile.linkedin, "_blank", "noopener,noreferrer"),
      });
    }
    if (resumeReady) {
      connect.push({
        id: "download-resume",
        label: "Download résumé",
        hint: "PDF",
        group: "Connect",
        keywords: "cv resume",
        run: () => window.open(profile.resume, "_blank", "noopener,noreferrer"),
      });
    }

    return [...nav, ...projCmds, ...themeCmds, ...connect];
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.keywords?.toLowerCase().includes(q) ?? false),
    );
  }, [commands, query]);

  // Global open/close shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_CMDK_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_CMDK_EVENT, onOpen);
    };
  }, []);

  // Lock scroll + focus the input while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = prev;
      cancelAnimationFrame(id);
    };
  }, [open]);

  // Keep the active row in range as the filter changes.
  useEffect(() => {
    setActive((a) => Math.min(a, Math.max(0, filtered.length - 1)));
  }, [filtered.length]);

  const runAt = useCallback(
    (idx: number) => {
      const cmd = filtered[idx];
      if (!cmd) return;
      close();
      // Defer so scroll-lock is released before any scroll/navigation runs.
      requestAnimationFrame(() => cmd.run());
    },
    [filtered, close],
  );

  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % Math.max(1, filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  if (!open) return null;

  // Render grouped, but keep a flat index for keyboard selection.
  let flat = -1;

  return createPortal(
    <div
      className="cmdk-backdrop"
      onClick={(e) => e.target === e.currentTarget && close()}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div className="cmdk-panel" onKeyDown={onListKey}>
        <div className="cmdk-input-row">
          <span className="cmdk-input-icon" aria-hidden="true">⌘</span>
          <input
            ref={inputRef}
            className="cmdk-input"
            type="text"
            placeholder="Jump to a section, project, theme…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            aria-label="Search commands"
            autoComplete="off"
            spellCheck={false}
          />
          <kbd className="cmdk-esc">ESC</kbd>
        </div>

        <div className="cmdk-list" ref={listRef} role="listbox">
          {filtered.length === 0 && (
            <p className="cmdk-empty">No matches for “{query}”.</p>
          )}
          {(["Navigate", "Projects", "Theme", "Connect"] as const).map((group) => {
            const items = filtered.filter((c) => c.group === group);
            if (items.length === 0) return null;
            return (
              <div className="cmdk-group" key={group}>
                <p className="cmdk-group-label">{group}</p>
                {items.map((c) => {
                  flat += 1;
                  const idx = flat;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="option"
                      aria-selected={idx === active}
                      className={"cmdk-item" + (idx === active ? " is-active" : "")}
                      onMouseEnter={() => setActive(idx)}
                      onClick={() => runAt(idx)}
                    >
                      <span className="cmdk-item-label">{c.label}</span>
                      <span className="cmdk-item-hint">{c.hint}</span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="cmdk-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>
    </div>,
    document.body,
  );
}
