import { afterEach, describe, expect, it, vi } from "vitest";
import { stageOk } from "./tokens";

const media = (reduce: boolean) =>
  vi.stubGlobal("matchMedia", (q: string) => ({ matches: reduce && q.includes("reduce"), media: q, addEventListener() {}, removeEventListener() {} }));

describe("stageOk", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("is off for reduced motion, so the SVG frames carry the story", () => {
    media(true);
    expect(stageOk()).toBe(false);
  });

  it("is off without WebGL (jsdom has none)", () => {
    media(false);
    expect(stageOk()).toBe(false);
  });
});
