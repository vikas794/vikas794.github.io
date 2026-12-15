import { useEffect, useState } from "react";
import { capabilities, type Capability } from "../../content/capabilities";
import { useDesktopWidth } from "../../motion/media";
import { Box, Frame } from "../film/iso";
import { LiveDataDemo, RolesDemo, SqlDemo } from "./Demos";

const DEMOS = { data: LiveDataDemo, roles: RolesDemo, sql: SqlDemo } as const;

function Detail({ c, as: H = "h3" }: { c: Capability; as?: "h2" | "h3" }) {
  const Demo = c.demo && DEMOS[c.demo];
  return (
    <article className="mp-detail" id={c.id} aria-labelledby={`${c.id}-h`}>
      <H id={`${c.id}-h`} className="mp-h">{c.name}</H>
      <p className="mp-line">{c.line}</p>
      <h4 className="mp-k">Problem</h4>
      <p>{c.problem}</p>
      <h4 className="mp-k">How I worked</h4>
      <p>{c.how}</p>
      <h4 className="mp-k">Try it</h4>
      {Demo ? <Demo /> : <p className="mp-note">Text entry for now. The demo is not good enough to show yet.</p>}
    </article>
  );
}

const K = 22;
// 4 x 2 city. Each building is a button for keyboard and screen readers.
const POS = capabilities.map((_, i) => [(i % 4) * 3.1, Math.floor(i / 4) * 3.6] as const);

// Buildings are a click target for pointer users; the chips below are the
// accessible, labelled controls for everyone.
function City({ sel, onSel }: { sel: string; onSel: (id: string) => void }) {
  return (
    <div>
      <Frame label="Isometric city of eight backend capabilities" ox={200} oy={40} h={250}>
        {capabilities.map((c, i) => {
          const [x, y] = POS[i];
          return (
            <g key={c.id} className={`mp-bld${c.id === sel ? " is-on" : ""}`} onClick={() => onSel(c.id)}>
              <Box x={x * K} y={y * K} w={1.7 * K} d={1.7 * K} h={c.height * K} tone={c.id === sel ? "data" : c.tone} />
            </g>
          );
        })}
      </Frame>
      <div className="mp-chips" role="group" aria-label="Capabilities">
        {capabilities.map((c) => (
          <button key={c.id} type="button" className="mp-chip" aria-pressed={c.id === sel} onClick={() => onSel(c.id)}>
            {c.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FeatureMap() {
  const wide = useDesktopWidth();
  const [view, setView] = useState<"map" | "list">("map");
  const [sel, setSel] = useState(capabilities[0].id);
  useEffect(() => {
    const id = location.hash.slice(1);
    // Reading the hash after hydration keeps the prerendered markup identical.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (capabilities.some((c) => c.id === id)) setSel(id);
  }, []);
  const pick = (id: string) => {
    setSel(id);
    history.replaceState(null, "", `#${id}`);
  };
  const showMap = wide && view === "map";
  const current = capabilities.find((c) => c.id === sel) ?? capabilities[0];

  return (
    <section className="mp" aria-labelledby="map-h">
      <div className="mp-head">
        <h2 id="map-h" className="mp-title">What I have built, as a city</h2>
        {wide && (
          <div className="mp-toggle" role="group" aria-label="View">
            <button type="button" className="mp-chip" aria-pressed={view === "map"} onClick={() => setView("map")}>Map</button>
            <button type="button" className="mp-chip" aria-pressed={view === "list"} onClick={() => setView("list")}>List</button>
          </div>
        )}
      </div>
      <p className="mp-lede">Eight capabilities from real backend work. Choose one for the problem, how I worked, and a small demo.</p>
      {showMap ? (
        <div className="mp-grid">
          <City sel={sel} onSel={pick} />
          <Detail c={current} />
        </div>
      ) : (
        <div className="mp-list">
          {capabilities.map((c) => <Detail key={c.id} c={c} />)}
        </div>
      )}
    </section>
  );
}
