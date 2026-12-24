// Pings IndexNow after a deploy so changed pages are recrawled quickly.
// The key file lives at /30d0ff6a661046118bc260dddce10f28.txt in public/.
import { execFileSync } from "node:child_process";

const HOST = "vikas794.github.io";
const KEY = "30d0ff6a661046118bc260dddce10f28";
const ROUTES = [
  { path: "", url: `https://${HOST}/` },
  { path: "projects/", url: `https://${HOST}/projects/` },
  { path: "experience/", url: `https://${HOST}/experience/` },
  { path: "about/", url: `https://${HOST}/about/` },
  { path: "contact/", url: `https://${HOST}/contact/` },
  { path: "resume/", url: `https://${HOST}/resume/` },
  { path: "code-architecture/", url: `https://${HOST}/code-architecture/` },
];

const RESUME_ONLY = /^(src\/pages\/ResumePage\.tsx|src\/content\/resumeSkills\.ts)$/;
const ARCH_ONLY = /^(src\/pages\/CodeArchitecturePage\.tsx)$/;

function changedFiles() {
  const before = process.env.GITHUB_EVENT_BEFORE;
  if (!before || /^0+$/.test(before)) return null;
  try {
    const out = execFileSync("git", ["diff", "--name-only", before, "HEAD"], { encoding: "utf8" });
    return out.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  } catch {
    return null;
  }
}

function targetsToPing() {
  const changed = changedFiles();
  if (changed === null) return ROUTES;
  if (changed.length === 0) return [];
  if (changed.some((file) => RESUME_ONLY.test(file)) && changed.every((file) => RESUME_ONLY.test(file))) {
    return ROUTES.filter((route) => route.path === "resume/");
  }
  if (changed.every((file) => ARCH_ONLY.test(file))) {
    return ROUTES.filter((route) => route.path === "code-architecture/");
  }
  return ROUTES;
}

async function main() {
  const targets = targetsToPing();
  if (targets.length === 0) {
    console.log("IndexNow: nothing changed, skipping ping.");
    return;
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList: targets.map((route) => route.url),
  };

  const endpoint = process.env.INDEXNOW_ENDPOINT ?? "https://api.indexnow.org/indexnow";
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15000),
      });
      if (response.ok) {
        console.log(`IndexNow: submitted ${targets.length} URL(s) (${response.status}).`);
        return;
      }
      console.warn(`IndexNow: attempt ${attempt} returned ${response.status}.`);
    } catch (error) {
      console.warn(`IndexNow: attempt ${attempt} failed (${error instanceof Error ? error.message : String(error)}).`);
    }
  }
  // Never fail a deployment because of a third-party ping.
  console.warn("IndexNow: giving up after 3 attempts.");
}

main();
