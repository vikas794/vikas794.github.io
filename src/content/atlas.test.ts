import { describe, expect, it } from "vitest";
import { atlas } from "./atlas";
import { caseStudies } from "./projects";
import { experiences } from "./experience";

const text = JSON.stringify([atlas, caseStudies, experiences]).toLowerCase();

describe("Published claims", () => {
  it("keeps banned claims and client names out of the content", () => {
    expect(text).not.toMatch(/zero-downtime|ddos|distributed|tiqwick|huhtamaki|allana|euroside|tgrmcc|coach vikram/);
  });
});
