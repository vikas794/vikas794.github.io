import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { trackEvent } from "../lib/analytics";
import { Icon } from "./Icon";

type FailureId = "jwt" | "backlog" | "db";
type SimPhase = "idle" | "running" | "blocked" | "done";
type TraitState = "idle" | "pass" | "warn" | "cut";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function matchesQuery(query: string): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia(query).matches
  );
}

function statusMessage(phase: SimPhase, step: number, failure: FailureId | null): string {
  if (phase === "running") {
    if (step <= 0) return "Sending request to Client Ingress…";
    if (step === 1) {
      return failure === "jwt"
        ? "Checking JWT at the security gate…"
        : "JWT verified — request passed the gate.";
    }
    if (step === 2) {
      return failure === "backlog"
        ? "Worker pool saturated — request queued for the next free @Async worker."
        : "Handed to the @Async worker pool.";
    }
    return failure === "db"
      ? "SQL / S3 write is slow — retrying with backoff."
      : "Persisting to SQL / S3…";
  }
  if (phase === "blocked") {
    return "401 Unauthorized — expired token rejected at the gate. The worker pool and storage were never called.";
  }
  if (phase === "done") {
    if (failure === "backlog") {
      return "200 OK — queued request picked up by an @Async worker and persisted to SQL / S3.";
    }
    if (failure === "db") {
      return "200 OK — slow write retried with backoff and committed to SQL / S3.";
    }
    return "200 OK — JWT verified, handled asynchronously, and persisted to SQL / S3.";
  }
  if (failure === "jwt") return "Expired JWT armed. Send a request to watch it stop at the 401 gate.";
  if (failure === "backlog") return "Queue backlog armed. Send a request to watch it wait for an @Async worker.";
  if (failure === "db") return "Slow DB armed. Send a request to watch the write retry.";
  return "Simulation: click a node to inject a failure, then send a request.";
}

export function HeroRequestSimulation() {
  const [failure, setFailure] = useState<FailureId | null>(null);
  const [phase, setPhase] = useState<SimPhase>("idle");
  const [step, setStep] = useState(-1);
  const timersRef = useRef<number[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  // Pause packet loops while the card is off-screen.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) stage.dataset.inview = entry.isIntersecting ? "true" : "false";
      },
      { threshold: 0.05 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const schedule = (at: number, run: () => void) => {
    timersRef.current.push(window.setTimeout(run, at));
  };

  function sendRequest() {
    if (phase === "running") return;
    clearTimers();
    const activeFailure = failure;
    trackEvent("hero_request_sent", { failure: activeFailure ?? "none" });

    if (matchesQuery(REDUCED_MOTION_QUERY)) {
      setStep(4);
      setPhase(activeFailure === "jwt" ? "blocked" : "done");
      return;
    }

    setPhase("running");
    setStep(0);
    schedule(500, () => setStep(1));
    if (activeFailure === "jwt") {
      schedule(1050, () => setPhase("blocked"));
      return;
    }
    schedule(1000, () => setStep(2));
    const storageAt = 1000 + (activeFailure === "backlog" ? 950 : 500);
    schedule(storageAt, () => setStep(3));
    const doneAt = storageAt + (activeFailure === "db" ? 950 : 500);
    schedule(doneAt, () => {
      setStep(4);
      setPhase("done");
    });
  }

  function toggleFailure(id: FailureId) {
    const next = failure === id ? null : id;
    clearTimers();
    setFailure(next);
    setPhase("idle");
    setStep(-1);
    trackEvent("hero_failure_toggle", { failure: next ?? "none" });
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card || event.pointerType !== "mouse") return;
    if (!matchesQuery(FINE_POINTER_QUERY) || matchesQuery(REDUCED_MOTION_QUERY)) return;
    const rect = card.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    card.style.setProperty("--tilt-y", `${((px - 0.5) * 3.2).toFixed(2)}deg`);
    card.style.setProperty("--tilt-x", `${((0.5 - py) * 3.2).toFixed(2)}deg`);
    card.style.setProperty("--glow-x", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--glow-y", `${(py * 100).toFixed(1)}%`);
  }

  function handlePointerLeave() {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--glow-x", "50%");
    card.style.setProperty("--glow-y", "40%");
  }

  const running = phase === "running";
  const jwtArmed = failure === "jwt";
  const status = statusMessage(phase, step, failure);

  const traits: Array<{ key: string; label: string; dot: string; state: TraitState }> = [
    {
      key: "jwt",
      label: "JWT check",
      dot: "chip-dot-cyan",
      state:
        failure === "jwt"
          ? phase === "blocked"
            ? "cut"
            : "warn"
          : phase === "done" || (running && step >= 1)
            ? "pass"
            : "idle",
    },
    {
      key: "async",
      label: "@Async",
      dot: "chip-dot-blue",
      state:
        phase === "blocked" || jwtArmed
          ? "cut"
          : failure === "backlog"
            ? phase === "done"
              ? "pass"
              : "warn"
            : phase === "done" || (running && step >= 2)
              ? "pass"
              : "idle",
    },
    {
      key: "store",
      label: "SQL / S3",
      dot: "chip-dot-emerald",
      state:
        phase === "blocked" || jwtArmed
          ? "cut"
          : failure === "db"
            ? phase === "done"
              ? "pass"
              : "warn"
            : phase === "done" || (running && step >= 3)
              ? "pass"
              : "idle",
    },
  ];

  const nodeClass = (base: string, extras: Array<[string, boolean]>) =>
    [base, ...extras.filter(([, on]) => on).map(([name]) => name)].join(" ");

  return (
    <div
      className="hero-sim-card"
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-failure={failure ?? "none"}
    >
      <div className="sim-head">
        <span className="sim-title">
          <span className="live-dot" aria-hidden="true" />
          <span>Request path simulation</span>
        </span>
        <button type="button" className="sim-send" onClick={sendRequest} disabled={running}>
          <Icon name="zap" size={16} />
          <span>{running ? "In flight…" : "Send request"}</span>
        </button>
      </div>

      <div
        className="sim-stage"
        ref={stageRef}
        data-inview="true"
        data-running={running ? "true" : "false"}
        data-phase={phase}
      >
        <div
          className={nodeClass("sim-node sim-node-ingress", [
            ["is-current", running && step === 0],
            ["is-done", phase === "done"],
          ])}
        >
          <span className="sim-node-tag">Ingress</span>
          <span className="sim-node-title">Client Ingress</span>
          <span className="sim-node-sub">HTTP · STOMP</span>
        </div>

        <div
          className={nodeClass("sim-link sim-link-h sim-link-1", [
            ["is-active", running && step === 0],
          ])}
          aria-hidden="true"
        >
          <span className="sim-packet" />
          <span className="sim-packet" />
        </div>

        <button
          type="button"
          className={nodeClass("sim-node sim-node-jwt", [
            ["is-current", running && step === 1],
            ["is-armed", jwtArmed],
          ])}
          aria-pressed={jwtArmed}
          onClick={() => toggleFailure("jwt")}
        >
          <span className="sim-node-tag">Auth gate</span>
          <span className="sim-node-title">JWT check</span>
          <span className="sim-node-sub">Security filter</span>
          <span className="sim-node-hint">{jwtArmed ? "Armed · 401" : "Inject expired JWT"}</span>
        </button>

        <div
          className={nodeClass("sim-link sim-link-v sim-link-2", [
            ["is-active", running && step === 1],
            ["is-cut", jwtArmed],
            ["is-slow", failure === "backlog" && !jwtArmed],
          ])}
          aria-hidden="true"
        >
          <span className="sim-packet" />
          <span className="sim-packet" />
        </div>

        <button
          type="button"
          className={nodeClass("sim-node sim-node-worker", [
            ["is-current", running && step === 2],
            ["is-armed", failure === "backlog"],
            ["is-muted", jwtArmed],
          ])}
          aria-pressed={failure === "backlog"}
          onClick={() => toggleFailure("backlog")}
        >
          <span className="sim-node-tag">Worker pool</span>
          <span className="sim-node-title">Async worker pool</span>
          <span className="sim-node-sub">@Async handlers</span>
          <span className="sim-lanes" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="sim-node-hint">
            {failure === "backlog" ? "Armed · queued" : "Inject queue backlog"}
          </span>
        </button>

        <div
          className={nodeClass("sim-link sim-link-h sim-link-reverse sim-link-3", [
            ["is-active", running && step === 2],
            ["is-cut", jwtArmed],
            ["is-slow", failure === "db" && !jwtArmed],
          ])}
          aria-hidden="true"
        >
          <span className="sim-packet" />
          <span className="sim-packet" />
        </div>

        <button
          type="button"
          className={nodeClass("sim-node sim-node-storage", [
            ["is-current", running && step === 3],
            ["is-armed", failure === "db"],
            ["is-muted", jwtArmed],
          ])}
          aria-pressed={failure === "db"}
          onClick={() => toggleFailure("db")}
        >
          <span className="sim-node-tag">Storage</span>
          <span className="sim-node-title">SQL / S3</span>
          <span className="sim-node-sub">SQL · S3</span>
          <span className="sim-node-hint">{failure === "db" ? "Armed · slow" : "Inject slow DB"}</span>
        </button>
      </div>

      <p className="sim-status" role="status" aria-live="polite">
        {status}
      </p>

      <ul className="sim-traits" aria-label="Request path checkpoints">
        {traits.map((trait) => (
          <li key={trait.key} className="sim-trait" data-state={trait.state}>
            <span className={`chip-dot ${trait.dot}`} aria-hidden="true" />
            {trait.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
