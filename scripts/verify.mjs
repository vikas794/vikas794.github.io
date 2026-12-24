// End-to-end verification in a real browser: prerendered routes, metadata,
// JSON-LD, axe accessibility, keyboard flow, touch targets, overflow, analytics
// events, no-JS readability, reduced motion and print output.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");
const localChrome = "C:/Users/admin/AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe";
const executablePath = process.env.CHROMIUM_PATH ?? (existsSync(localChrome) ? localChrome : undefined);
const SITE = "https://vikas794.github.io";
const EMAIL = "vikasjaiswal794@gmail.com";

const ROUTES = [
  { name: "home", path: "/", jsonLd: ["Person"], status: 200 },
  { name: "projects", path: "/projects/", jsonLd: ["BreadcrumbList"], status: 200 },
  { name: "experience", path: "/experience/", jsonLd: ["BreadcrumbList"], status: 200 },
  { name: "about", path: "/about/", jsonLd: ["FAQPage", "BreadcrumbList"], status: 200 },
  { name: "contact", path: "/contact/", jsonLd: ["BreadcrumbList"], status: 200 },
  { name: "resume", path: "/resume/", jsonLd: ["Person", "WebPage", "BreadcrumbList"], status: 200 },
  {
    name: "code-architecture",
    path: "/code-architecture/",
    jsonLd: ["BreadcrumbList"],
    status: 200,
  },
  { name: "not-found", path: "/404.html", jsonLd: [], status: 200 },
];

const failures = [];
let checks = 0;

function check(condition, message) {
  checks += 1;
  if (!condition) {
    failures.push(message);
    console.log(`  FAIL ${message}`);
  }
  return Boolean(condition);
}

function section(title) {
  console.log(`\n# ${title}`);
}

function attachErrorWatcher(page, errors) {
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${String(error)}`));
}

async function startPreview() {
  if (process.env.BASE_URL) return { base: process.env.BASE_URL.replace(/\/$/, ""), stop: () => {} };
  const port = Number(process.env.PREVIEW_PORT ?? 4188);
  const base = `http://127.0.0.1:${port}`;
  const child = spawn(
    process.execPath,
    [
      "node_modules/vite/bin/vite.js",
      "preview",
      "--port",
      String(port),
      "--strictPort",
      "--host",
      "127.0.0.1",
      "--bypass-lock",
    ],
    { cwd: root, stdio: "ignore" },
  );
  const stop = () => {
    if (!child.killed) child.kill();
  };
  let up = false;
  for (let attempt = 0; attempt < 80; attempt += 1) {
    try {
      const response = await fetch(`${base}/`);
      if (response.ok) {
        up = true;
        break;
      }
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  if (!up) {
    stop();
    throw new Error(`Preview server did not start on ${base}`);
  }
  return { base, stop };
}

async function runAxe(page) {
  await page.addScriptTag({ path: axePath });
  return page.evaluate(async () => {
    const results = await window.axe.run(document, { resultTypes: ["violations"] });
    return results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      nodes: violation.nodes.length,
      targets: violation.nodes.slice(0, 3).map((node) => node.target.join(" ")),
    }));
  });
}

function reportAxe(label, violations) {
  const blocking = violations.filter((item) => item.impact === "serious" || item.impact === "critical");
  if (violations.length > 0) {
    const summary = violations
      .map((item) => `${item.id} [${item.impact ?? "n/a"}] x${item.nodes} (${item.targets.join(", ")})`)
      .join("; ");
    console.log(`  axe ${label}: ${violations.length} rule(s): ${summary}`);
  }
  check(blocking.length === 0, `axe ${label}: no serious/critical violations (${blocking.length})`);
}

async function testRoutes(browser, base) {
  section("Prerendered routes, metadata, JSON-LD, images, axe");
  for (const route of ROUTES) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" }); // scroll fade-ins would be read as low contrast
    const page = await context.newPage();
    const errors = [];
    const requests = [];
    attachErrorWatcher(page, errors);
    page.on("request", (request) => requests.push(request.url()));

    const response = await page.goto(base + route.path, { waitUntil: "networkidle" });
    await page.waitForTimeout(200);
    check(response?.status() === route.status, `${route.name}: HTTP ${route.status} (got ${response?.status()})`);

    // Trigger lazy images (the portrait sits below the fold) before asserting loads.
    const lazyImages = page.locator('img[loading="lazy"]');
    if ((await lazyImages.count()) > 0) {
      await lazyImages.first().scrollIntoViewIfNeeded();
      await page
        .waitForFunction(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0), null, {
          timeout: 5000,
        })
        .catch(() => {});
    }

    const info = await page.evaluate((site) => {
      const text = (selector) => document.querySelector(selector)?.getAttribute("content") ?? "";
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "";
      const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')].map((script) => {
        try {
          return JSON.parse(script.textContent ?? "");
        } catch {
          return { error: "invalid JSON" };
        }
      });
      const hashLinks = [...document.querySelectorAll('a[href^="#"]')]
        .map((link) => link.getAttribute("href") ?? "")
        .filter((href) => href.length > 1);
      const missingAnchors = hashLinks.filter((href) => !document.getElementById(decodeURIComponent(href.slice(1))));
      const images = [...document.images].map((image) => ({
        src: image.getAttribute("src") ?? "",
        alt: image.getAttribute("alt"),
        loaded: image.complete && image.naturalWidth > 0,
      }));
      return {
        title: document.title,
        description: text('meta[name="description"]'),
        robots: text('meta[name="robots"]'),
        canonical,
        ogTitle: text('meta[property="og:title"]'),
        ogDescription: text('meta[property="og:description"]'),
        ogImage: text('meta[property="og:image"]'),
        ogUrl: text('meta[property="og:url"]'),
        twitterCard: text('meta[name="twitter:card"]'),
        twitterImage: text('meta[name="twitter:image"]'),
        lang: document.documentElement.lang,
        h1Count: document.querySelectorAll("h1").length,
        hasMain: Boolean(document.querySelector("main#main")),
        hasSkip: Boolean(document.querySelector("a.skip-link[href='#main']")),
        hasHeader: Boolean(document.querySelector("header.site-header")),
        hasFooter: Boolean(document.querySelector("footer#contact")),
        jsonLdTypes: jsonLd.map((block) => block["@type"]).filter(Boolean),
        jsonLdInvalid: jsonLd.some((block) => block.error),
        missingAnchors,
        images,
        dataRoute: document.documentElement.dataset.route,
        fakeDataMsg: document.querySelector("[data-msg]") !== null,
        preloads: [...document.querySelectorAll('link[rel="preload"]')].map((link) => link.getAttribute("href") ?? ""),
        fontsLoaded: document.fonts.status,
        bodyFont: getComputedStyle(document.body).fontFamily,
        siteUrl: site,
      };
    }, SITE);

    check(info.title.length > 10, `${route.name}: <title> present`);
    check(info.description.length >= 50, `${route.name}: meta description present`);
    check(info.canonical.startsWith(info.siteUrl), `${route.name}: canonical absolute on ${info.siteUrl}`);
    check(info.ogTitle.length > 0, `${route.name}: og:title present`);
    check(info.ogDescription.length > 0, `${route.name}: og:description present`);
    check(info.ogImage.startsWith(`${info.siteUrl}/assets/`), `${route.name}: og:image asset present`);
    check(info.ogUrl === info.canonical, `${route.name}: og:url matches canonical`);
    check(/summary_large_image|summary/.test(info.twitterCard), `${route.name}: twitter:card present`);
    check(info.twitterImage === info.ogImage, `${route.name}: twitter:image matches og:image`);
    check(info.lang === "en", `${route.name}: html lang="en"`);
    check(info.h1Count === 1, `${route.name}: exactly one h1 (got ${info.h1Count})`);
    check(info.hasMain && info.hasSkip && info.hasHeader && info.hasFooter, `${route.name}: shell landmarks`);
    check(!info.fakeDataMsg, `${route.name}: no client-render fallback marker`);
    check(info.missingAnchors.length === 0, `${route.name}: hash links resolve (missing: ${info.missingAnchors.join(", ")})`);
    check(info.jsonLdInvalid === false, `${route.name}: JSON-LD parses`);
    for (const type of route.jsonLd) {
      check(info.jsonLdTypes.includes(type), `${route.name}: JSON-LD includes ${type}`);
    }
    if (route.name === "home") {
      check(info.jsonLdTypes.includes("Person"), "home: Person schema present");
    }
    if (route.name === "not-found") {
      check(/noindex/.test(info.robots), "not-found: robots noindex");
    } else {
      check(/index/.test(info.robots) && !/noindex/.test(info.robots), `${route.name}: robots indexable`);
    }
    check(info.dataRoute === route.name, `${route.name}: data-route attribute matches (${info.dataRoute})`);
    for (const image of info.images) {
      check(image.alt !== null, `${route.name}: image ${image.src} has alt`);
      check(image.loaded, `${route.name}: image ${image.src} loaded`);
    }
    check(info.fontsLoaded === "loaded", `${route.name}: document fonts loaded`);
    check(/Overpass/i.test(info.bodyFont), `${route.name}: Overpass font applied (${info.bodyFont})`);
    check(info.preloads.some((href) => href.includes("overpass")), `${route.name}: Overpass font preloaded`);

    const external = requests.filter((url) => !url.startsWith(base) && !url.startsWith("data:") && !url.startsWith("blob:"));
    const allowedExternal = external.filter(
      (url) => /googletagmanager\.com|google-analytics\.com/.test(url) && process.env.VITE_GA4_ID,
    );
    check(
      external.length === allowedExternal.length,
      `${route.name}: no unexpected third-party requests (${external.join(", ")})`,
    );

    const violations = await runAxe(page);
    reportAxe(`${route.name}@1440`, violations);
    check(errors.length === 0, `${route.name}: no console/page errors (${errors.join(" | ")})`);
    await context.close();
  }
}

async function testMobile(browser, base) {
  section("Mobile 375px: overflow, touch targets, axe, drawer");
  const context = await browser.newContext({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const errors = [];
  attachErrorWatcher(page, errors);

  for (const route of ROUTES.filter((item) => item.name !== "not-found")) {
    await page.goto(base + route.path, { waitUntil: "networkidle" });
    await page.waitForTimeout(200);
    const overflow = await page.evaluate(() => ({
      doc: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      body: document.body.scrollWidth - document.body.clientWidth,
    }));
    check(overflow.doc <= 1 && overflow.body <= 1, `${route.name}@375: no horizontal overflow (${JSON.stringify(overflow)})`);

    const offenders = await page.evaluate(() => {
      const found = [];
      const selector = "a[href], button, summary, label.query-tab, input";
      for (const element of document.querySelectorAll(selector)) {
        if (element.closest("pre, .sr-only, .query-radio")) continue;
        if (element.closest(".mobile-menu:not([open]) .mobile-menu-panel")) continue;
        const style = getComputedStyle(element);
        if (style.display === "none" || style.visibility === "hidden") continue;
        const rect = element.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;
        if (rect.width < 43.5 || rect.height < 43.5) {
          found.push({
            tag: element.tagName,
            cls: String(element.className).slice(0, 50),
            text: (element.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 28),
            w: Math.round(rect.width),
            h: Math.round(rect.height),
          });
        }
      }
      return found;
    });
    check(offenders.length === 0, `${route.name}@375: touch targets >= 44px (${JSON.stringify(offenders)})`);

    const violations = await runAxe(page);
    reportAxe(`${route.name}@375`, violations);
  }

  // Mobile menu keyboard + pointer behaviour.
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(150);
  check(await page.locator(".primary-nav").isHidden(), "mobile: desktop nav hidden");
  await page.locator(".menu-toggle").click();
  check(await page.locator(".mobile-menu").evaluate((el) => el.open), "mobile: menu opens on toggle");
  check(await page.locator(".mobile-menu-panel nav").isVisible(), "mobile: menu panel visible");
  await page.keyboard.press("Escape");
  check((await page.locator(".mobile-menu").evaluate((el) => el.open)) === false, "mobile: Escape closes menu");
  check(
    (await page.evaluate(() => document.activeElement?.classList.contains("menu-toggle"))) === true,
    "mobile: focus returns to menu toggle after Escape",
  );
  await page.locator(".menu-toggle").focus();
  await page.keyboard.press("Enter");
  check(await page.locator(".mobile-menu").evaluate((el) => el.open), "mobile: Enter opens menu");
  await page.mouse.click(360, 700);
  check((await page.locator(".mobile-menu").evaluate((el) => el.open)) === false, "mobile: outside click closes menu");
  check(errors.length === 0, `mobile: no console errors (${errors.join(" | ")})`);
  await context.close();
}

async function testWidths(browser, base) {
  section("Responsive overflow at 1440 / 1024 / 768 / 375");
  for (const width of [1440, 1024, 768, 375]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    for (const route of ROUTES) {
      await page.goto(base + route.path, { waitUntil: "networkidle" });
      await page.waitForTimeout(100);
      const overflow = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        body: document.body.scrollWidth - document.body.clientWidth,
        height: document.documentElement.scrollHeight,
      }));
      check(
        overflow.doc <= 1 && overflow.body <= 1,
        `${route.name}@${width}: no horizontal overflow (${JSON.stringify(overflow)})`,
      );
    }
    await context.close();
  }
}

async function pushEvents(page) {
  return page.evaluate(() =>
    (window.dataLayer ?? []).map((entry) => ({ name: entry[0], params: entry[1], data: entry[2] })),
  );
}

async function testInteractions(browser, base) {
  section("Keyboard, copy email, drawers, tabs, analytics, download");
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    permissions: ["clipboard-read", "clipboard-write"],
  });
  const page = await context.newPage();
  const errors = [];
  attachErrorWatcher(page, errors);
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(250);

  // Regular motion is enabled by default.
  const motion = await page.evaluate(() => {
    const flow = document.querySelector(".flow-dash");
    return {
      exists: Boolean(flow),
      animationName: flow ? getComputedStyle(flow).animationName : "",
      dataLayer: Array.isArray(window.dataLayer),
      gtag: typeof window.gtag,
    };
  });
  check(motion.exists && motion.animationName !== "none", "motion: flow animation present by default");
  check(motion.dataLayer && motion.gtag === "function", "analytics: dataLayer and gtag stub initialised");

  // Skip link: first Tab focuses it visibly, Enter moves focus to main.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.keyboard.press("Tab");
  await page.waitForTimeout(300);
  const skip = await page.evaluate(() => {
    const active = document.activeElement;
    const rect = active?.getBoundingClientRect();
    return {
      className: active?.className ?? "",
      focused: document.activeElement === active,
      visible: Boolean(rect && rect.width > 0 && rect.height > 0 && rect.top >= 0 && rect.left >= 0),
      rect: rect ? { top: Math.round(rect.top), left: Math.round(rect.left), w: Math.round(rect.width) } : null,
    };
  });
  check(skip.className.includes("skip-link"), `keyboard: first Tab reaches skip link (${skip.className})`);
  check(skip.visible, `keyboard: skip link visible when focused (${JSON.stringify(skip.rect)})`);
  await page.keyboard.press("Enter");
  await page.waitForTimeout(150);
  check(
    (await page.evaluate(() => document.activeElement?.id)) === "main" ||
      (await page.evaluate(() => location.hash)) === "#main",
    "keyboard: Enter on skip link targets main",
  );

  // Focus ring visible on a button (outline is not none when keyboard focused).
  await page.locator(".email-copy-btn").focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  const focusRing = await page.evaluate(() => {
    const element = document.activeElement;
    const style = element ? getComputedStyle(element) : null;
    return { cls: element?.className ?? "", outline: style?.outlineStyle ?? "", width: style?.outlineWidth ?? "" };
  });
  check(
    focusRing.cls.includes("email-copy-btn") && focusRing.outline !== "none" && parseFloat(focusRing.width) > 0,
    `keyboard: visible focus ring on copy button (${JSON.stringify(focusRing)})`,
  );

  // Query before/after: side by side on a wide card, CSS-only radio tabs on a narrow one.
  check(
    (await page.locator(".query-before").isVisible()) && (await page.locator(".query-after").isVisible()),
    "query: both panels shown side by side at 1440",
  );
  await page.setViewportSize({ width: 700, height: 900 });
  const beforeVisible = await page.locator(".query-before").isVisible();
  const afterHidden = await page.locator(".query-after").isHidden();
  check(beforeVisible && afterHidden, "query tabs: Before shown, After hidden by default");
  await page.locator(".query-tab-after").click();
  await page.waitForTimeout(120);
  check(await page.locator(".query-radio-after").isChecked(), "query tabs: After radio checked after click");
  check(await page.locator(".query-after").isVisible(), "query tabs: After panel visible after click");
  check(await page.locator(".query-before").isHidden(), "query tabs: Before panel hidden after click");
  const liveText = await page.locator('.query-visual [aria-live="polite"]').textContent();
  check(/After/.test(liveText ?? ""), "query tabs: live region announces After panel");
  await page.locator(".query-tab-before").click();
  await page.waitForTimeout(120);
  check(await page.locator(".query-before").isVisible(), "query tabs: Before panel restored");
  check(await page.locator(".query-after").isHidden(), "query tabs: After panel hidden again");
  await page.setViewportSize({ width: 1440, height: 900 });

  // Case study drawer opens and tracks its id.
  const firstDetails = page.locator("#case-studies details.case-drawer").first();
  const caseId = await page.locator("#case-studies article.case-study").first().getAttribute("id");
  check((await firstDetails.evaluate((el) => el.open)) === false, "drawer: case study details closed initially");
  await firstDetails.locator("summary").click();
  await page.waitForTimeout(120);
  check(await firstDetails.evaluate((el) => el.open), "drawer: case study details opens");
  check(
    (await page.locator("#case-studies details.case-drawer code").first().isVisible()) === true,
    "drawer: code block visible when open",
  );
  const eventsAfterDrawer = await pushEvents(page);
  check(
    eventsAfterDrawer.some(
      (event) => event.name === "event" && event.params === "case_study_drawer_expand" && event.data?.case_study_id === caseId,
    ),
    `analytics: case_study_drawer_expand fired with ${caseId}`,
  );

  // Resume PDF download link triggers a real download and its event.
  const pdfLink = page.locator("#contact a.channel-card-pdf");
  const [download] = await Promise.all([page.waitForEvent("download"), pdfLink.click()]);
  check(
    download.suggestedFilename() === "Vikas_Jaiswal_JavaBackendDeveloper.pdf",
    `download: resume PDF filename (${download.suggestedFilename()})`,
  );
  await page.waitForTimeout(120);
  const eventsAfterDownload = await pushEvents(page);
  check(
    eventsAfterDownload.some((event) => event.name === "event" && event.params === "resume_pdf_download"),
    "analytics: resume_pdf_download fired",
  );

  // Prevent external navigation for the contact link tests.
  await page.evaluate(() => {
    document.addEventListener(
      "click",
      (event) => {
        const target = event.target instanceof Element ? event.target.closest("a[href]") : null;
        if (target) event.preventDefault();
      },
      { capture: true },
    );
  });

  await page.locator(".email-copy-btn").click();
  await page.waitForTimeout(250);
  const copyState = await page.evaluate(() => ({
    status: document.querySelector(".email-status")?.textContent ?? "",
    button: document.querySelector(".email-copy-btn")?.textContent?.trim() ?? "",
  }));
  check(/copied/i.test(copyState.status) && /Copied/i.test(copyState.button), `copy email: confirmation shown (${copyState.button})`);
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  check(clipboard === EMAIL, `copy email: clipboard has ${EMAIL} (got ${clipboard})`);
  const eventsAfterCopy = await pushEvents(page);
  check(
    eventsAfterCopy.some((event) => event.name === "event" && event.params === "email_copy" && event.data?.copied === true),
    "analytics: email_copy fired with copied=true",
  );

  await page.locator('#contact a[href^="https://www.linkedin.com"]').click();
  await page.waitForTimeout(120);
  const eventsAfterChannel = await pushEvents(page);
  check(
    eventsAfterChannel.some(
      (event) => event.name === "event" && event.params === "contact_channel_click" && event.data?.channel === "linkedin",
    ),
    "analytics: contact_channel_click fired with linkedin",
  );

  // Route navigation by real link click.
  await page.evaluate(() => {
    document.removeEventListener("click", () => {}, true);
  });
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await Promise.all([page.waitForNavigation({ waitUntil: "networkidle" }), page.locator('.primary-nav a[href="/resume/"]').click()]);
  check(page.url().endsWith("/resume/"), `navigation: header Résumé link loads /resume/ (${page.url()})`);
  check((await page.locator("h1").textContent())?.includes("Vikas Jaiswal") === true, "navigation: résumé h1 rendered");
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle" }),
    page.locator('.footer-links a[href="/code-architecture/"]').click(),
  ]);
  check(page.url().endsWith("/code-architecture/"), `navigation: footer Architecture link loads /code-architecture/ (${page.url()})`);
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle" }),
    page.locator('.primary-nav a[href="/contact/"]').click(),
  ]);
  check((await page.locator("form.contact-form").count()) === 1, "navigation: header Contact link loads the form");

  check(errors.length === 0, `interactions: no console/page errors (${errors.join(" | ")})`);
  await context.close();
}

async function testResume(browser, base) {
  section("Résumé page: ATS content, direct PDF, print toolbar, download analytics");
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  attachErrorWatcher(page, errors);
  await page.goto(base + "/resume/", { waitUntil: "networkidle" });
  await page.waitForTimeout(150);
  const resume = await page.evaluate(() => ({
    h1: document.querySelector("h1")?.textContent?.trim() ?? "",
    role: document.querySelector(".resume-role")?.textContent?.trim() ?? "",
    pdfHref: document.querySelector(".resume-toolbar a.btn-primary")?.getAttribute("href") ?? "",
    pdfDownload: document.querySelector(".resume-toolbar a.btn-primary")?.getAttribute("download") ?? "",
    sections: [...document.querySelectorAll(".resume-section-title")].map((el) => el.textContent?.trim() ?? ""),
    hasToolbar: Boolean(document.querySelector(".resume-toolbar")),
    printButton: document.querySelector(".resume-toolbar button")?.textContent?.trim() ?? "",
    paragraphs: document.querySelectorAll(".resume-sheet p, .resume-sheet li").length,
  }));
  check(resume.h1 === "Vikas Jaiswal", `resume: name h1 (${resume.h1})`);
  check(resume.role === "Java Spring Boot Backend Developer", `resume: role line (${resume.role})`);
  check(resume.pdfHref === "/assets/Vikas_Jaiswal_JavaBackendDeveloper.pdf", `resume: PDF link (${resume.pdfHref})`);
  check(resume.pdfDownload === "Vikas_Jaiswal_JavaBackendDeveloper.pdf", `resume: PDF download attribute (${resume.pdfDownload})`);
  for (const heading of ["Summary", "Experience", "Technical Skills", "Education & Certifications"]) {
    check(resume.sections.includes(heading), `resume: section ${heading}`);
  }
  check(resume.hasToolbar && /Print Résumé/.test(resume.printButton), "resume: print toolbar button present");
  check(resume.paragraphs > 25, `resume: ATS readable content (${resume.paragraphs} text blocks)`);

  const pdfResponse = await context.request.get(base + resume.pdfHref);
  const pdfBytes = await pdfResponse.body();
  check(pdfResponse.status() === 200 && pdfBytes.subarray(0, 5).toString() === "%PDF-", "resume: PDF asset served");

  const [download] = await Promise.all([page.waitForEvent("download"), page.locator(".resume-toolbar a.btn-primary").click()]);
  check(download.suggestedFilename() === "Vikas_Jaiswal_JavaBackendDeveloper.pdf", "resume: toolbar PDF downloads");
  await page.waitForTimeout(120);
  const events = await pushEvents(page);
  check(
    events.some(
      (event) =>
        event.name === "event" &&
        event.params === "resume_pdf_download" &&
        event.data?.location === "resume_toolbar",
    ),
    "analytics: resume_pdf_download from toolbar",
  );

  // Print media hides chrome and keeps the sheet.
  await page.emulateMedia({ media: "print" });
  const printStyles = await page.evaluate(() => ({
    header: getComputedStyle(document.querySelector(".site-header")).display,
    footer: getComputedStyle(document.querySelector("footer")).display,
    toolbar: getComputedStyle(document.querySelector(".resume-toolbar")).display,
    skip: getComputedStyle(document.querySelector(".skip-link")).display,
    sheetShadow: getComputedStyle(document.querySelector(".resume-sheet")).boxShadow,
    sheetBg: getComputedStyle(document.querySelector(".resume-sheet")).backgroundColor,
  }));
  check(printStyles.header === "none" && printStyles.footer === "none", `print: header/footer hidden (${JSON.stringify(printStyles)})`);
  check(printStyles.toolbar === "none", "print: résumé toolbar hidden");
  check(printStyles.skip === "none", "print: skip link hidden");
  check(printStyles.sheetShadow === "none", `print: résumé sheet shadow removed (${printStyles.sheetShadow})`);
  const pdf = await page.pdf({ format: "A4", printBackground: true });
  check(pdf.length > 15000, `print: résumé PDF generated (${pdf.length} bytes)`);
  await page.emulateMedia({ media: "screen" });
  check(errors.length === 0, `resume: no console errors (${errors.join(" | ")})`);
  await context.close();
}

async function testPrintAndNoJs(browser, base) {
  section("Print reveal / restore, no-JS readability, reduced motion");
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto(base + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(150);
  const printFlow = await page.evaluate(() => {
    const details = [...document.querySelectorAll("details")];
    const initiallyOpen = details.filter((el) => el.open).length;
    window.dispatchEvent(new Event("beforeprint"));
    const openedForPrint = details.every((el) => el.open);
    window.dispatchEvent(new Event("afterprint"));
    const restoredOpen = details.filter((el) => el.open).length;
    return { count: details.length, initiallyOpen, openedForPrint, restoredOpen };
  });
  check(printFlow.count > 3, `print: home has details to reveal (${printFlow.count})`);
  check(printFlow.openedForPrint, "print: beforeprint opens every drawer");
  check(
    printFlow.restoredOpen === printFlow.initiallyOpen,
    `print: afterprint restores drawer state (${printFlow.restoredOpen} vs ${printFlow.initiallyOpen})`,
  );

  // No-JS: pre-rendered content and both query panels remain readable.
  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
  const noJsPage = await noJs.newPage();
  await noJsPage.goto(base + "/", { waitUntil: "load" });
  const noJsInfo = await noJsPage.evaluate(() => {
    const before = document.querySelector(".query-before");
    const after = document.querySelector(".query-after");
    const visible = (el) => {
      if (!el) return false;
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && rect.height > 0;
    };
    return {
      htmlClass: document.documentElement.className,
      h1: document.querySelector("h1")?.textContent?.trim() ?? "",
      bodyFont: getComputedStyle(document.body).fontFamily,
      bodyText: document.body.innerText.length,
      before: visible(before),
      after: visible(after),
      tabs: getComputedStyle(document.querySelector(".query-tabs")).display,
      sections: ["case-studies", "capabilities", "experience", "atlas", "certifications", "message", "contact"].filter(
        (id) => document.getElementById(id) !== null,
      ),
      caseCount: document.querySelectorAll("#case-studies article.case-study").length,
    };
  });
  check(!/\bjs\b/.test(noJsInfo.htmlClass), `no-JS: html has no js class (${noJsInfo.htmlClass})`);
  check(noJsInfo.h1.length > 10, `no-JS: hero heading readable (${noJsInfo.h1})`);
  check(/Overpass/i.test(noJsInfo.bodyFont), "no-JS: stylesheet applied");
  check(noJsInfo.bodyText > 4000, `no-JS: substantial prerendered copy (${noJsInfo.bodyText} chars)`);
  check(noJsInfo.sections.length === 7, `no-JS: all home sections present (${noJsInfo.sections.length}/7)`);
  check(noJsInfo.before && noJsInfo.after, "no-JS: both query panels visible");
  check(noJsInfo.tabs === "none", "no-JS: query tabs hidden when JS is off");
  check(noJsInfo.caseCount === 4, `no-JS: case studies (${noJsInfo.caseCount}) present`);
  await noJsPage.goto(base + "/about/", { waitUntil: "load" });
  const noJsFaq = await noJsPage.evaluate(() => ({
    count: document.querySelectorAll("#faq details").length,
    text: document.querySelector("#faq details")?.textContent?.length ?? 0,
  }));
  check(noJsFaq.count === 5 && noJsFaq.text > 50, `no-JS: FAQ present on /about/ (${noJsFaq.count})`);
  await noJsPage.goto(base + "/resume/", { waitUntil: "load" });
  const noJsResume = await noJsPage.evaluate(() => ({
    h1: document.querySelector("h1")?.textContent?.trim() ?? "",
    text: document.querySelector(".resume-sheet")?.innerText.length ?? 0,
  }));
  check(noJsResume.h1 === "Vikas Jaiswal" && noJsResume.text > 2000, "no-JS: résumé readable");
  await noJs.close();

  // Reduced motion turns off animations and stacks both query panels/tabs.
  const reduced = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(base + "/", { waitUntil: "networkidle" });
  await reducedPage.waitForTimeout(150);
  const reducedInfo = await reducedPage.evaluate(() => {
    const styleOf = (selector) => {
      const element = document.querySelector(selector);
      return element ? getComputedStyle(element) : null;
    };
    const flow = styleOf(".flow-dash");
    const branch = styleOf(".fan-branch-flow");
    const rail = styleOf(".lane-rail");
    const btn = styleOf(".btn");
    const panelBefore = styleOf(".query-before");
    const panelAfter = styleOf(".query-after");
    return {
      matches: matchMedia("(prefers-reduced-motion: reduce)").matches,
      flow: flow ? { name: flow.animationName, duration: flow.animationDuration } : null,
      branch: branch ? { name: branch.animationName, duration: branch.animationDuration } : null,
      rail: rail ? { name: rail.animationName, duration: rail.animationDuration } : null,
      transition: btn ? parseFloat(btn.transitionDuration) : 1,
      tabs: styleOf(".query-tabs")?.display ?? "",
      before: panelBefore?.display ?? "",
      after: panelAfter?.display ?? "",
      radio: styleOf(".query-radio")?.display ?? "",
    };
  });
  check(reducedInfo.matches, "reduced motion: media query active");
  check(reducedInfo.flow?.name === "none", `reduced motion: flow animation off (${JSON.stringify(reducedInfo.flow)})`);
  check(reducedInfo.branch?.name === "none", `reduced motion: fan-out animation off (${JSON.stringify(reducedInfo.branch)})`);
  check(reducedInfo.rail?.name === "none", `reduced motion: rail animation off (${JSON.stringify(reducedInfo.rail)})`);
  check(reducedInfo.transition <= 0.01, `reduced motion: transitions near-zero (${reducedInfo.transition})`);
  check(reducedInfo.tabs === "none", "reduced motion: query tabs hidden");
  check(reducedInfo.before === "block" && reducedInfo.after === "block", "reduced motion: both query panels shown");
  check(reducedInfo.radio === "none", "reduced motion: radio inputs hidden");
  await reduced.close();
}

async function main() {
  let server;
  let browser;
  try {
    server = await startPreview();
    browser = await chromium.launch({ executablePath, headless: true });
    console.log(`Verifying ${server.base}`);
    await testRoutes(browser, server.base);
    await testMobile(browser, server.base);
    await testWidths(browser, server.base);
    await testInteractions(browser, server.base);
    await testResume(browser, server.base);
    await testPrintAndNoJs(browser, server.base);
  } finally {
    if (browser) await browser.close();
    if (server) server.stop();
  }

  console.log(`\n${checks - failures.length}/${checks} checks passed.`);
  if (failures.length > 0) {
    console.error(`${failures.length} check(s) failed:`);
    for (const failure of failures) console.error(` - ${failure}`);
    process.exitCode = 1;
  } else {
    console.log("All browser verification checks passed.");
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
