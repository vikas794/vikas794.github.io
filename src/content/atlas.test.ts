import { describe, expect, it } from "vitest";
import { atlas } from "./atlas";
import { scenes } from "./scenes";

const text = JSON.stringify([atlas, scenes]).toLowerCase();

describe("Atlas claims", () => {
  it("keeps banned claims and client names out", () => {
    expect(text).not.toMatch(/zero-downtime|ddos|distributed|tiqwick|huhtamaki|allana|euroside|tgrmcc/);
  });
});
