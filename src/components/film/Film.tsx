import { useEffect } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Link } from "react-router";
import { homeFaqs } from "../../content/faq";
import { profile } from "../../content/profile";
import { proofStrip } from "../../content/projects";
import { experiences } from "../../content/experience";
import { scenes, logoNames } from "../../content/scenes";
import TechLogo from "../TechLogo";
import CopyEmail from "../CopyEmail";
import { RESUME_PDF } from "../layout/Header";
import ChapterNav from "./ChapterNav";
import Typed from "./Typed";
import Portrait from "./Portrait";
import Staged from "./Staged";
import WorkStack from "../work/WorkStack";
import RequestTrace from "./RequestTrace";
import { NextFrame, OpeningFrame } from "./frames";

const byId = Object.fromEntries(scenes.map((s) => [s.id, s]));

function Scene({ id, children, frame, className = "" }: { id: string; children: React.ReactNode; frame?: React.ReactNode; className?: string }) {
  const s = byId[id];
  return (
    <section id={id} className={`fm-scene ${className}`} aria-labelledby={`${id}-h`}>
      <div className="fm-wrap fm-grid">
        <div className="fm-copy">
          <h2 id={`${id}-h`} className="fm-h2">
            {s.title}
          </h2>
          <p className="fm-lede">{s.line}</p>
          {children}
        </div>
        {frame && <div className="fm-art">{frame}</div>}
      </div>
    </section>
  );
}

const More = ({ to, children }: { to: string; children: string }) => (
  <Link to={to} className="fm-link">
    {children}
    <ArrowRight size={16} aria-hidden="true" />
  </Link>
);

// The film as a static, fully readable page. Motion and 3D are layered on
// top later and never gate the words.
// Text enters once as it scrolls into view. Only what starts below the fold
// is hidden, and only after hydration, so nothing is ever hidden without JS.
function useRevealOnce() {
  useEffect(() => {
    // Touch: copy is simply there. Hiding it and fading it in makes the scroll feel late.
    if (matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(".fm-scene:not(.fm-opening) .fm-copy, .fm-rows")].filter((el) => el.getBoundingClientRect().top > innerHeight);
    els.forEach((el) => el.classList.add("fm-rv"));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))), { rootMargin: "0px 0px -10% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// The closing button leans toward the pointer: a small pull that says "this one".
function useMagnet() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const btn = document.querySelector<HTMLElement>(".fm-end .fm-btn-primary");
    if (!btn) return;
    const move = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      btn.style.translate = `${dx * 10}px ${dy * 8}px`;
    };
    const leave = () => { btn.style.translate = ""; };
    btn.addEventListener("pointermove", move);
    btn.addEventListener("pointerleave", leave);
    return () => { btn.removeEventListener("pointermove", move); btn.removeEventListener("pointerleave", leave); };
  }, []);
}

export default function Film() {
  useRevealOnce();
  useMagnet();
  return (
    <div className="fm-film">
      <ChapterNav />
      <section id="top" className="fm-scene fm-opening" aria-labelledby="opening-h">
        <div className="fm-wrap fm-grid">
          <div className="fm-copy">
            <h1 id="opening-h" className="fm-h1" aria-label="How does this work?">
              <Typed words={[{ text: "How" }, { text: "does" }, { text: "this" }, { text: "work?", em: true }]} />
            </h1>
            <p className="fm-lede">
              <strong>{profile.name}</strong>, Java Spring Boot developer in {profile.locality}. {profile.headline}.
            </p>
            <p className="status fm-hero-status">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </p>
            <ul className="fm-hero-proof" aria-label="Results, measured">
              {[proofStrip[0], proofStrip[1], proofStrip[3]].map((p) => (
                <li key={p.label}>
                  <a href={`#work`}>
                    <strong>{p.value}</strong>
                    <span>{p.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="fm-art">
            <Staged kind="opening" ratio="420 / 310">
              <OpeningFrame />
            </Staged>
          </div>
        </div>
      </section>

      <Scene id="curious" className="fm-curious">
        <Portrait />
      </Scene>

      <RequestTrace />

      <section id="work" className="fm-scene fm-work" aria-labelledby="work-h">
        <div className="fm-wrap">
          <h2 id="work-h" className="fm-h2">
            {byId.work.title}
          </h2>
          <p className="fm-lede">{byId.work.line}</p>
          <WorkStack />
          <ul className="fm-logos" aria-label="Technologies I use">
            {logoNames.map((n) => (
              <TechLogo key={n} name={n} />
            ))}
          </ul>
        </div>
      </section>

      <Scene id="next" frame={
          <Staged kind="next" ratio="420 / 320">
            <NextFrame />
          </Staged>
        }>
        <More to="/about/">How I work</More>
      </Scene>

      <section id="answers" className="fm-scene fm-answers" aria-labelledby="answers-h">
        <div className="fm-wrap">
          <h2 id="answers-h" className="fm-h2">
            Quick answers.
          </h2>
          <dl className="fm-qa">
            {homeFaqs.map((f) => (
              <div key={f.question}>
                <dt>{f.question}</dt>
                <dd>{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="end" className="fm-scene fm-end" aria-labelledby="end-h">
        <div className="fm-wrap">
          <h2 id="end-h" className="fm-h2">
            {byId.end.title}
          </h2>
          <p className="status fm-end-status">
            <span className="status-dot" aria-hidden="true" />
            Open now. I reply within a day.
          </p>
          <a href={`mailto:${profile.email}`} className="fm-bigmail">
            {profile.email}
            <ArrowRight size={28} aria-hidden="true" />
          </a>
          <ol className="fm-rows" aria-label="Experience">
            {experiences.map((e) => (
              <li key={e.company}>
                <span className="fm-row-role">{e.role}</span>
                <span className="fm-row-co">{e.company.split(" · ")[0]}</span>
                <span className="fm-row-when">{e.period}</span>
              </li>
            ))}
          </ol>
          <p className="fm-lede">{byId.end.line}</p>
          <div className="fm-actions">
            <a href={`mailto:${profile.email}`} className="fm-btn fm-btn-primary fm-btn-lg">
              <Mail size={18} aria-hidden="true" />
              Email me
            </a>
            <a href={RESUME_PDF} download className="fm-btn fm-btn-ghost fm-btn-lg">
              <Download size={18} aria-hidden="true" />
              Résumé
            </a>
            <CopyEmail email={profile.email} className="fm-btn fm-btn-quiet fm-btn-lg" />
          </div>
        </div>
      </section>
    </div>
  );
}
