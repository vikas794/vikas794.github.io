import { useSyncExternalStore } from "react";

// Tiny synthesized UI sound. On by default, but browsers keep audio silent until
// the first click or key press, so nothing plays before the visitor interacts.
// The header toggle turns it off and remembers the choice. No audio files.
const KEY = "sound";
let ctx: AudioContext | null = null;
let on = true;
const listeners = new Set<() => void>();

try {
  on = typeof localStorage === "undefined" || localStorage.getItem(KEY) !== "off";
} catch {
  /* private mode */
}

const emit = () => listeners.forEach((l) => l());
export const useSound = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => on,
    () => false,
  );

function audio(): AudioContext | null {
  if (!on || typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx ??= new Ctor();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType, gain: number, to = freq, at = 0) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + at;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t);
  o.stop(t + dur + 0.02);
}

export const sfx = {
  // A market tick: short, dry, quiet.
  tick: () => tone(2200, 0.025, "square", 0.012),
  // A packet leaving the socket.
  click: () => {
    tone(420, 0.09, "sine", 0.05, 900);
    tone(1400, 0.04, "triangle", 0.02, 1800, 0.05);
  },
  // Page change: filtered noise sweep.
  whoosh: () => {
    const a = audio();
    if (!a) return;
    const t = a.currentTime;
    const len = Math.floor(a.sampleRate * 0.45);
    const buf = a.createBuffer(1, len, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const src = a.createBufferSource();
    src.buffer = buf;
    const f = a.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = 1.2;
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(3200, t + 0.4);
    const g = a.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.06, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    src.connect(f).connect(g).connect(a.destination);
    src.start(t);
  },
  // Connection established.
  chime: () => {
    tone(523.25, 0.5, "sine", 0.05);
    tone(659.25, 0.5, "sine", 0.04, 659.25, 0.08);
    tone(783.99, 0.7, "sine", 0.035, 783.99, 0.16);
  },
};

// Must run inside the click that toggles it, so the AudioContext may start.
export function setSound(next: boolean) {
  on = next;
  try {
    localStorage.setItem(KEY, next ? "on" : "off");
  } catch {
    /* private mode */
  }
  emit();
  if (next) sfx.chime();
}
