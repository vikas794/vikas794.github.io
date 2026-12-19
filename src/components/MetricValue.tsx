import { useEffect, useRef, useState } from "react";

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const COUNT_DURATION_MS = 900;

// Only plain numeric metrics count up. Compound values like "1 → Thousands"
// stay static so the count-up never distorts their meaning.
function parseCountableMetric(value: string): ParsedMetric | null {
  const match = /^([+−-]?)(\d+)([a-zA-Z%]*)$/.exec(value.trim());
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const target = Number(digits);
  if (!Number.isFinite(target) || target <= 0) return null;
  return { prefix, target, suffix };
}

export function MetricValue({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = parseCountableMetric(value);
    const node = ref.current;
    if (!parsed || !node) return;

    const prefersReducedMotion =
      typeof window.matchMedia === "function" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setDisplay(value);
      return;
    }

    let frame = 0;
    let started = false;

    const format = (progress: number) => {
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * parsed.target);
      if (current === 0) return `0${parsed.suffix}`;
      return `${parsed.prefix}${current}${parsed.suffix}`;
    };

    const run = () => {
      if (started) return;
      started = true;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / COUNT_DURATION_MS);
        if (progress >= 1) {
          setDisplay(value);
          return;
        }
        setDisplay(format(progress));
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            run();
            return;
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
