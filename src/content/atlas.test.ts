import { describe, expect, it } from "vitest";
import { atlas } from "./atlas";
import { scenes } from "./scenes";

const text = JSON.stringify([atlas, scenes]).toLowerCase();

describe("Atlas claims", () => {
  it("never says it was built alone: the repository has another contributor", () => {
    expect(text).not.toMatch(/on my own|single-handed|solo/);
  });
  it("keeps banned claims and client names out", () => {
    expect(text).not.toMatch(/zero-downtime|ddos|distributed|tiqwick|huhtamaki|allana|euroside|tgrmcc/);
  });
});
