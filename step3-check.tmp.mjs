import { spawn } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const root = "D:/Personal/vikas794.github.io";
const outDir = path.join(root, "docs/screenshots");
mkdirSync(outDir, { recursive: true });
const chrome = "C:/Users/admin/AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe";
const executablePath = existsSync(chrome) ? chrome : undefined;
const port = 4196;
const base = `http://127.0.0.1:${port}`;
const watchdog = setTimeout(() => {
  console.error("watchdog: step 3 check timed out");
  process.exit(2);
}, 150000);
watchdog.unref();
const child = spawn(
  process.execPath,
  ["node_modules/vite/bin/vite.js", "preview", "--port", String(port), "--strictPort", "--host", "127.0.0.1", "--bypass-lock"],
  { cwd: root, stdio: "ignore" },
);
async function waitUp() {
  for (let i = 0; i < 80; i += 1) {
    try {
      if ((await fetch(`${base}/`)).ok) return;
    } catch {
      // preview still starting
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error("preview not up");
}
const results = [];
const check = (ok, name, detail = "") => {
  results.push({ ok, name, detail });
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` — ${detail}` : ""}`);
};
async function newPage(browser, { width, height, theme = "light", reducedMotion = "no-preference", hasTouch = false, isMobile = false }) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch, isMobile, deviceScaleFactor: 2, reducedMotion });
  await context.addInitScript((t) => {
    try {
      localStorage.setItem("theme", t);
    } catch {
      // storage unavailable in this context
    }
  }, theme);
  const page = await context.newPage();
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  return { context, page, errors };
}

async function main() {
  await waitUp();
  const browser = await chromium.launch({ executablePath, headless: true });

  // ---------------------------------------------------------------
  // Home desktop 1280 light: statement, progress, rail, analytics
  // ---------------------------------------------------------------
  {
    const { context, page, errors } = await newPage(browser, { width: 1280, height: 800, theme: "light" });
    await page.goto(base + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);

    const top = await page.evaluate(() => {
      const progress = document.querySelector(".scroll-progress");
      const statement = document.querySelector(".statement-band");
      const rail = document.querySelector(".section-rail");
      const active = document.querySelector(".section-rail-link.is-active");
      return {
        progressDisplay: progress ? getComputedStyle(progress).display : "missing",
        progressAnim: progress ? getComputedStyle(progress).animationName : "",
        progressTimeline: progress ? getComputedStyle(progress).animationTimeline : "",
        statementText: statement?.textContent?.replace(/\s+/g, " ").trim() ?? "",
        statementAnim: getComputedStyle(document.querySelector(".statement-main")).animationName,
        railDisplay: rail ? getComputedStyle(rail).display : "missing",
        railLinks: document.querySelectorAll(".section-rail-link").length,
        active: active?.getAttribute("href") ?? "",
        heroFootHasQuote: Boolean(document.querySelector(".hero-foot blockquote")),
        heroWordAnim: getComputedStyle(document.querySelector(".hero-word")).animationName,
        sectionHeadAnim: getComputedStyle(document.querySelector("#case-studies .section-head")).animationName,
      };
    });
    check(
      top.progressDisplay === "block" && top.progressAnim === "scrollProgressGrow",
      "progress line enabled with scroll timeline",
      JSON.stringify({ d: top.progressDisplay, a: top.progressAnim, t: top.progressTimeline }),
    );
    check(
      top.statementText.includes("My work lives where nobody looks until it breaks") &&
        top.statementText.includes("I like it there."),
      "statement carries full philosophy copy",
      top.statementText,
    );
    check(top.statementAnim === "statementRise", "statement uses view timeline animation", top.statementAnim);
    check(
      top.railDisplay === "flex" && top.railLinks === 10,
      "section rail visible with 10 links",
      JSON.stringify({ d: top.railDisplay, n: top.railLinks }),
    );
    check(top.active === "#hero", "rail starts on intro", top.active);
    check(!top.heroFootHasQuote, "hero-foot no longer duplicates quote");
    check(top.sectionHeadAnim.includes("revealRise"), "section heads use view reveal", top.sectionHeadAnim);
    check(top.heroWordAnim.includes("heroWordIn"), "hero animation still works", top.heroWordAnim);

    // Statement screenshot (light)
    await page.evaluate(() => document.querySelector(".statement-band").scrollIntoView({ block: "center" }));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(outDir, "step3-statement-1280-light.png") });

    // Progress grows as page scrolls
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(400);
    const bottom = await page.evaluate(() => {
      const progress = document.querySelector(".scroll-progress");
      const m = new DOMMatrixReadOnly(getComputedStyle(progress).transform);
      return {
        scaleX: Math.round(m.a * 100) / 100,
        active: document.querySelector(".section-rail-link.is-active")?.getAttribute("href") ?? "",
        contactTop: Math.round(document.querySelector("#contact").getBoundingClientRect().top),
      };
    });
    check(bottom.scaleX > 0.92, "progress line fills near bottom", JSON.stringify(bottom));
    check(bottom.active === "#contact", "rail active becomes contact at bottom", bottom.active);

    // Rail click + analytics
    await page.locator(".section-rail-link[href='#case-studies']").click();
    await page.waitForTimeout(1100);
    const afterClick = await page.evaluate(() => ({
      hash: location.hash,
      active: document.querySelector(".section-rail-link.is-active")?.getAttribute("href") ?? "",
      events: (window.dataLayer ?? []).filter((e) => e[0] === "event").map((e) => ({ name: e[1], params: e[2] })),
    }));
    check(afterClick.hash === "#case-studies" || afterClick.active === "#case-studies", "rail link navigates", JSON.stringify(afterClick.hash));
    check(
      afterClick.events.some((e) => e.name === "nav_rail_click" && e.params?.section === "case-studies"),
      "rail click tracked",
    );

    // Keyboard focus reveals rail label (real Tab traversal → :focus-visible)
    await page.locator(".skip-link").focus();
    let railFocused = "";
    for (let i = 0; i < 70; i += 1) {
      await page.keyboard.press("Tab");
      railFocused = await page.evaluate(() => {
        const el = document.activeElement;
        return el?.classList.contains("section-rail-link") ? (el.getAttribute("href") ?? "") : "";
      });
      if (railFocused) break;
    }
    await page.waitForTimeout(300);
    const focusedLabel = await page.evaluate(() => {
      const link = document.activeElement;
      const label = link?.querySelector(".section-rail-label");
      return {
        href: link?.getAttribute("href") ?? "",
        cls: link?.className ?? "",
        focusVisible: link?.matches(":focus-visible") ?? false,
        outline: link ? getComputedStyle(link).outlineStyle : "",
        labelOpacity: label ? getComputedStyle(label).opacity : "",
      };
    });
    check(
      focusedLabel.href !== "" && focusedLabel.focusVisible && focusedLabel.labelOpacity === "1" && focusedLabel.outline !== "none",
      "rail keyboard focus reveals label + visible focus ring",
      JSON.stringify(focusedLabel),
    );

    // Dark theme via real toggle (init script resets localStorage on reload)
    await page.locator(".primary-nav .theme-toggle").click();
    await page.waitForTimeout(350);
    const darkOn = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    check(darkOn, "dark theme applied via toggle");
    await page.evaluate(() => document.querySelector(".statement-band").scrollIntoView({ block: "center" }));
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(outDir, "step3-statement-1280-dark.png") });

    check(errors.length === 0, "desktop home: no console errors", errors.join(" | "));
    await context.close();
  }

  // ---------------------------------------------------------------
  // Architecture desktop 1280: pinned request-path scrollytelling
  // ---------------------------------------------------------------
  {
    const { context, page, errors } = await newPage(browser, { width: 1280, height: 800, theme: "light" });
    await page.goto(base + "/code-architecture/", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);

    const initial = await page.evaluate(() => ({
      progress: getComputedStyle(document.querySelector(".scroll-progress")).display,
      rail: document.querySelector(".section-rail"),
      diagramPosition: getComputedStyle(document.querySelector(".scrolly-diagram")).position,
      stepCount: document.querySelectorAll(".scrolly-step").length,
      activeIndex: [...document.querySelectorAll(".scrolly-step")].findIndex((el) => el.classList.contains("is-active")),
      nodeStates: [...document.querySelectorAll(".scrolly-node")].map((el) => el.getAttribute("data-state")),
      archCaseAnim: getComputedStyle(document.querySelector(".arch-case")).animationName,
      title: document.querySelector("h1")?.textContent?.trim(),
    }));
    check(initial.progress === "block", "architecture: progress line present", initial.progress);
    check(initial.rail === null, "architecture: home-only rail absent");
    check(initial.title === "The architecture behind the outcomes.", "architecture: h1 intact", initial.title);
    check(
      initial.diagramPosition === "sticky" && initial.stepCount === 4,
      "architecture: request-path diagram is sticky with 4 steps",
      JSON.stringify({ p: initial.diagramPosition, n: initial.stepCount }),
    );
    check(initial.archCaseAnim.includes("revealRise"), "architecture: case reveal present", initial.archCaseAnim);

    // Scroll to the third step and confirm active step + pinned diagram
    const target = await page.evaluate(() => {
      const step = document.querySelectorAll(".scrolly-step")[2];
      const rect = step.getBoundingClientRect();
      const y = window.scrollY + rect.top - (window.innerHeight - rect.height) / 2;
      window.scrollTo(0, y);
      return Math.round(y);
    });
    await page.waitForTimeout(500);
    const scrolled = await page.evaluate(() => {
      const diagram = document.querySelector(".scrolly-diagram");
      const dRect = diagram.getBoundingClientRect();
      const steps = [...document.querySelectorAll(".scrolly-step")];
      const stepRects = steps.map((s) => {
        const r = s.getBoundingClientRect();
        return { top: Math.round(r.top), bottom: Math.round(r.bottom) };
      });
      return {
        diagramTop: Math.round(dRect.top),
        diagramPosition: getComputedStyle(diagram).position,
        activeIndex: steps.findIndex((el) => el.classList.contains("is-active")),
        activeData: steps.map((el) => el.getAttribute("data-active")),
        nodeStates: [...document.querySelectorAll(".scrolly-node")].map((el) => el.getAttribute("data-state")),
        stepRects,
      };
    });
    check(
      scrolled.diagramPosition === "sticky" && Math.abs(scrolled.diagramTop - 128) <= 2,
      "architecture: diagram pins while steps scroll",
      JSON.stringify({ target, top: scrolled.diagramTop, rects: scrolled.stepRects }),
    );
    check(
      scrolled.activeIndex === 2 && scrolled.nodeStates.join(",") === "passed,passed,active,upcoming",
      "architecture: third step activates with passed/active/upcoming nodes",
      JSON.stringify({ active: scrolled.activeIndex, states: scrolled.nodeStates }),
    );
    await page.screenshot({ path: path.join(outDir, "step3-scrolly-1280-light.png") });

    // Dark theme screenshot of the scrolly block
    await page.locator(".primary-nav .theme-toggle").click();
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(outDir, "step3-scrolly-1280-dark.png") });
    check(await page.evaluate(() => document.documentElement.classList.contains("dark")), "architecture: dark toggle applied");

    // Print layout sanity for the scrolly section
    await page.emulateMedia({ media: "print" });
    const printStyles = await page.evaluate(() => {
      const diagram = document.querySelector(".scrolly-diagram");
      const step = document.querySelector(".scrolly-step");
      const progress = document.querySelector(".scroll-progress");
      const packet = document.querySelector(".scrolly-packet");
      return {
        diagramPosition: getComputedStyle(diagram).position,
        stepMinHeight: getComputedStyle(step).minHeight,
        progress: getComputedStyle(progress).display,
        packet: getComputedStyle(packet).display,
        layoutDisplay: getComputedStyle(document.querySelector(".scrolly-layout")).display,
      };
    });
    check(
      printStyles.diagramPosition === "static" &&
        printStyles.stepMinHeight === "0px" &&
        printStyles.progress === "none" &&
        printStyles.packet === "none",
      "architecture: print flattens scrolly + hides progress/packets",
      JSON.stringify(printStyles),
    );
    await page.emulateMedia({ media: "screen" });

    check(errors.length === 0, "architecture desktop: no console errors", errors.join(" | "));
    await context.close();
  }

  // ---------------------------------------------------------------
  // Mobile 390: home statement, rail hidden, arch scrolly stacked
  // ---------------------------------------------------------------
  {
    const { context, page, errors } = await newPage(browser, { width: 390, height: 844, theme: "light", hasTouch: true, isMobile: true });
    await page.goto(base + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const m = await page.evaluate(() => ({
      rail: document.querySelector(".section-rail") ? getComputedStyle(document.querySelector(".section-rail")).display : "missing",
      progress: getComputedStyle(document.querySelector(".scroll-progress")).display,
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      statementFont: getComputedStyle(document.querySelector(".statement-main")).fontSize,
    }));
    check(m.rail === "none", "390 home: section rail hidden", m.rail);
    check(m.overflow <= 1, "390 home: no horizontal overflow", String(m.overflow));
    check(m.progress === "block", "390 home: progress line active", m.progress);
    await page.evaluate(() => document.querySelector(".statement-band").scrollIntoView({ block: "start" }));
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, "step3-statement-390-light.png") });

    await page.goto(base + "/code-architecture/", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    const archM = await page.evaluate(() => {
      const diagram = document.querySelector(".scrolly-diagram");
      const layout = document.querySelector(".scrolly-layout");
      const step = document.querySelector(".scrolly-step");
      return {
        position: getComputedStyle(diagram).position,
        columns: getComputedStyle(layout).gridTemplateColumns.split(" ").length,
        stepMinHeight: getComputedStyle(step).minHeight,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    check(
      archM.position === "static" && archM.columns === 1 && archM.stepMinHeight === "0px",
      "390 architecture: scrolly stacks with static diagram and no forced min-height",
      JSON.stringify(archM),
    );
    check(archM.overflow <= 1, "390 architecture: no horizontal overflow", String(archM.overflow));
    await page.evaluate(() => {
      const section = document.querySelector("#arch-request-path");
      const y = window.scrollY + section.getBoundingClientRect().top - 56;
      window.scrollTo(0, y);
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, "step3-scrolly-390-light.png") });

    check(errors.length === 0, "mobile: no console errors", errors.join(" | "));
    await context.close();
  }

  // Mobile 390 dark: statement + scrolly screenshots
  {
    const { context, page, errors } = await newPage(browser, { width: 390, height: 844, theme: "dark", hasTouch: true, isMobile: true });
    await page.goto(base + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    await page.evaluate(() => document.querySelector(".statement-band").scrollIntoView({ block: "start" }));
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, "step3-statement-390-dark.png") });
    check(await page.evaluate(() => document.documentElement.classList.contains("dark")), "390 dark: theme applied");

    await page.goto(base + "/code-architecture/", { waitUntil: "networkidle" });
    await page.waitForTimeout(400);
    await page.evaluate(() => {
      const section = document.querySelector("#arch-request-path");
      const y = window.scrollY + section.getBoundingClientRect().top - 56;
      window.scrollTo(0, y);
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, "step3-scrolly-390-dark.png") });
    check(errors.length === 0, "mobile dark: no console errors", errors.join(" | "));
    await context.close();
  }

  // ---------------------------------------------------------------
  // Reduced motion: settled final state, no scroll reveals
  // ---------------------------------------------------------------
  {
    const { context, page, errors } = await newPage(browser, { width: 1280, height: 800, reducedMotion: "reduce" });
    await page.goto(base + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const rm = await page.evaluate(() => ({
      progress: getComputedStyle(document.querySelector(".scroll-progress")).display,
      sectionHead: getComputedStyle(document.querySelector("#case-studies .section-head")).animationName,
      statement: getComputedStyle(document.querySelector(".statement-main")).animationName,
      statementTransform: getComputedStyle(document.querySelector(".statement-main")).transform,
      statementColor: getComputedStyle(document.querySelector(".statement-close")).color,
      rail: getComputedStyle(document.querySelector(".section-rail")).display,
      cardReveal: getComputedStyle(document.querySelector(".opinion-card")).animationName,
    }));
    check(rm.progress === "none", "reduced: progress line hidden", rm.progress);
    check(
      rm.statement === "none" && rm.cardReveal === "none" && rm.sectionHead === "none",
      "reduced: scroll reveals off",
      JSON.stringify(rm),
    );
    check(rm.statementTransform === "none", "reduced: statement settled", rm.statementTransform);
    await page.evaluate(() => document.querySelector(".statement-band").scrollIntoView({ block: "center" }));
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(outDir, "step3-reduced-1280.png") });

    await page.goto(base + "/code-architecture/", { waitUntil: "networkidle" });
    await page.waitForTimeout(300);
    const rmArch = await page.evaluate(() => {
      const step = document.querySelectorAll(".scrolly-step")[1];
      const y = window.scrollY + step.getBoundingClientRect().top - (window.innerHeight - step.getBoundingClientRect().height) / 2;
      window.scrollTo(0, y);
      return {
        packetAnim: getComputedStyle(document.querySelector(".scrolly-packet")).animationName,
        stepText: step.textContent?.replace(/\s+/g, " ").trim().slice(0, 40) ?? "",
      };
    });
    await page.waitForTimeout(350);
    const rmArchActive = await page.evaluate(() => ({
      active: document.querySelectorAll(".scrolly-step")[1]?.classList.contains("is-active"),
      packetAnim: getComputedStyle(document.querySelector(".scrolly-packet")).animationName,
    }));
    // Second step may share the center band with the first at page load; active is whichever IO reported last.
    check(rmArch.packetAnim === "none" && rmArchActive.packetAnim === "none", "reduced architecture: packet animation off", rmArch.packetAnim);
    check(rmArch.stepText.length > 10, "reduced architecture: step content readable", rmArch.stepText);
    check(errors.length === 0, "reduced: no console errors", errors.join(" | "));
    await context.close();
  }

  // ---------------------------------------------------------------
  // No-JS: content readable, choreography is progressive enhancement
  // ---------------------------------------------------------------
  {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    await page.goto(base + "/", { waitUntil: "load" });
    const nojs = await page.evaluate(() => ({
      progress: getComputedStyle(document.querySelector(".scroll-progress")).display,
      statement: document.querySelector(".statement-main")?.textContent?.slice(0, 30) ?? "",
      caseHeadDisplay: getComputedStyle(document.querySelector("#case-studies .section-head")).display,
      rail: getComputedStyle(document.querySelector(".section-rail")).display,
      statementOpacity: getComputedStyle(document.querySelector(".statement-main")).opacity,
    }));
    check(nojs.progress === "block", "no-JS: CSS-only progress line still works", nojs.progress);
    check(nojs.statement.startsWith("My work lives") && nojs.statementOpacity === "1", "no-JS: statement copy visible", nojs.statement);
    check(nojs.caseHeadDisplay !== "none", "no-JS: section head rendered");
    check(nojs.rail === "none", "no-JS: rail hidden", nojs.rail);

    await page.goto(base + "/code-architecture/", { waitUntil: "load" });
    const nojsArch = await page.evaluate(() => {
      const diagram = document.querySelector(".scrolly-diagram");
      const steps = [...document.querySelectorAll(".scrolly-step")];
      const visible = (el) => {
        if (!el) return false;
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return s.display !== "none" && s.visibility !== "hidden" && r.height > 0;
      };
      return {
        diagram: visible(diagram),
        steps: steps.filter(visible).length,
        firstActive: steps[0]?.classList.contains("is-active") ?? false,
        diagramPosition: getComputedStyle(diagram).position,
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });
    check(
      nojsArch.diagram && nojsArch.steps === 4 && nojsArch.firstActive,
      "no-JS architecture: diagram + all four steps visible, first marked active",
      JSON.stringify(nojsArch),
    );
    check(nojsArch.overflow <= 1, "no-JS architecture: no overflow", String(nojsArch.overflow));
    await context.close();
  }

  await browser.close();
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} step 3 checks passed.`);
  if (failed.length) {
    console.log("FAILED:", failed.map((f) => f.name).join("; "));
    process.exitCode = 1;
  }
}
main()
  .catch(async (e) => {
    console.error(e);
    process.exitCode = 1;
    process.exit(1);
  })
  .finally(() => {
    if (!child.killed) child.kill();
  });
