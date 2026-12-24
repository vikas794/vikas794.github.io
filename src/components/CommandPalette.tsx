import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { caseStudies } from "../content/caseStudies";
import { profile } from "../content/profile";
import { trackEvent } from "../lib/analytics";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  preview?: string[];
  run: () => void;
}

export const OPEN_PALETTE_EVENT = "open-command-palette";

function go(href: string) {
  window.location.assign(href);
}

// Hash links on the home page scroll in place; from other routes they navigate.
function goSection(id: string) {
  if (location.pathname === "/" || location.pathname === "") {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
      return;
    }
  }
  go(`/#${id}`);
}

export function CommandPalette() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [status, setStatus] = useState("");
  const listId = useId();

  const close = useCallback(() => dialogRef.current?.close(), []);

  const items = useMemo<PaletteItem[]>(() => {
    const sections: Array<[string, string]> = [
      ["case-studies", "Case studies"],
      ["capabilities", "Capabilities"],
      ["experience", "Experience"],
      ["atlas", "Atlas"],
      ["faq", "FAQ"],
      ["contact", "Contact"],
    ];
    return [
      ...sections.map(([id, label]) => ({
        id: `s-${id}`,
        group: "Sections",
        label,
        run: () => goSection(id),
      })),
      ...caseStudies.map((study) => ({
        id: `c-${study.id}`,
        group: "Case studies",
        label: study.title,
        hint: `Case ${study.number}`,
        preview: study.metrics.map((metric) => `${metric.value} ${metric.label}`),
        run: () => goSection(study.id),
      })),
      // Not on the home page: lives on /about/.
      { id: "s-how-i-work", group: "Sections", label: "How I work", run: () => go("/about/#how-i-work") },
      ...["Projects", "Experience", "About", "Contact"].map((label) => ({
        id: `p-${label.toLowerCase()}`,
        group: "Pages",
        label,
        run: () => go(`/${label.toLowerCase()}/`),
      })),
      { id: "p-resume", group: "Pages", label: "Résumé", run: () => go("/resume/") },
      {
        id: "p-arch",
        group: "Pages",
        label: "Code & System Architecture",
        run: () => go("/code-architecture/"),
      },
      {
        id: "a-email",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setStatus("Email copied");
            trackEvent("email_copy", { source: "palette" });
          } catch {
            setStatus(`Copy failed. Email: ${profile.email}`);
          }
        },
      },
      {
        id: "a-theme",
        group: "Actions",
        label: "Toggle light / dark theme",
        run: () => document.querySelector<HTMLButtonElement>(".theme-toggle")?.click(),
      },
    ];
  }, []);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? items.filter((item) => `${item.group} ${item.label}`.toLowerCase().includes(needle)) : items;
  }, [items, query]);

  const active = results[Math.min(cursor, results.length - 1)];

  useEffect(() => {
    const open = () => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      setQuery("");
      setCursor(0);
      setStatus("");
      dialog.showModal();
      inputRef.current?.focus();
      trackEvent("palette_open");
    };
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, open);
    };
  }, [close]);

  function choose(item: PaletteItem | undefined) {
    if (!item) return;
    item.run();
    if (item.id !== "a-email") close();
  }

  function onInputKey(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setCursor((value) => Math.min(value + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setCursor((value) => Math.max(value - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(active);
    }
  }

  let lastGroup = "";
  return (
    <dialog
      ref={dialogRef}
      className="palette"
      aria-label="Command palette"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="palette-box">
        <input
          ref={inputRef}
          className="palette-input"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={active ? `${listId}-${active.id}` : undefined}
          aria-label="Search sections, case studies and actions"
          placeholder="Jump to a section, case study or action"
          autoComplete="off"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setCursor(0);
          }}
          onKeyDown={onInputKey}
        />
        <div className="palette-body">
          <ul id={listId} className="palette-list" role="listbox" aria-label="Results">
            {results.map((item, index) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              return (
                <li key={item.id} role="presentation">
                  {showGroup ? <span className="palette-group">{item.group}</span> : null}
                  <div
                    id={`${listId}-${item.id}`}
                    role="option"
                    aria-selected={active?.id === item.id}
                    className={`palette-item${active?.id === item.id ? " is-active" : ""}`}
                    onMouseMove={() => setCursor(index)}
                    onClick={() => choose(item)}
                  >
                    <span>{item.label}</span>
                    {item.hint ? <span className="palette-hint">{item.hint}</span> : null}
                  </div>
                </li>
              );
            })}
            {results.length === 0 ? <li className="palette-empty">No matches</li> : null}
          </ul>
          {active?.preview ? (
            <div className="palette-preview" aria-hidden="true">
              <span className="palette-group">Verified outcomes</span>
              <ul>
                {active.preview.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
        <div className="palette-foot" aria-live="polite">
          {status || "↑↓ to move · Enter to open · Esc to close"}
        </div>
      </div>
    </dialog>
  );
}
