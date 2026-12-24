// One-off generator for the social preview cards and raster icons.
// Usage: node scripts/generate-assets.mjs
import { createServer } from "node:http";
import { readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = path.join(root, "public");
const assetsDir = path.join(publicDir, "assets");

const MIME = {
  ".woff2": "font/woff2",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
};

function startServer() {
  return new Promise((resolve) => {
    const server = createServer(async (req, res) => {
      try {
        const urlPath = decodeURIComponent((req.url ?? "/").split("?")[0]);
        const filePath = path.join(publicDir, urlPath);
        if (!filePath.startsWith(publicDir)) throw new Error("forbidden");
        const info = await stat(filePath);
        if (!info.isFile()) throw new Error("not a file");
        const data = await readFile(filePath);
        res.writeHead(200, { "content-type": MIME[path.extname(filePath)] ?? "application/octet-stream", "access-control-allow-origin": "*" });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end("not found");
      }
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

function findChromium() {
  const candidate = process.env.CHROMIUM_PATH ?? "C:/Users/admin/AppData/Local/ms-playwright/chromium-1259/chrome-win64/chrome.exe";
  return candidate && stat(candidate).then(() => candidate).catch(() => undefined);
}

const fontBase = (port) => `http://127.0.0.1:${port}`;

function fontFaces(port) {
  // Instrument Serif is the accent voice, as on the site.

  return `
    @font-face { font-family: "Instrument Serif"; font-style: italic; font-display: block; src: url("${fontBase(port)}/fonts/instrument-serif-latin-400-italic.woff2") format("woff2"); }
    @font-face { font-family: "Overpass"; font-style: normal; font-weight: 100 900; font-display: block; src: url("${fontBase(port)}/fonts/overpass-latin-wght-normal.woff2") format("woff2"); }
    @font-face { font-family: "JetBrains Mono"; font-style: normal; font-weight: 400 700; font-display: block; src: url("${fontBase(port)}/fonts/jetbrains-mono-400_700-normal.woff2") format("woff2"); }
  `;
}

function portfolioHtml(port) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
    ${fontFaces(port)}
    *{box-sizing:border-box;margin:0;padding:0}
    html,body{width:1200px;height:630px;overflow:hidden}
    body{font-family:"Overpass",system-ui,sans-serif;background:#11161f;color:#f5f6f3}
    .card{position:relative;width:1200px;height:630px;padding:54px 64px 50px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;
      background:radial-gradient(760px 440px at 88% 0%, rgba(143,180,255,.17), transparent 62%),radial-gradient(620px 420px at 0% 100%, rgba(138,174,255,.13), transparent 65%),linear-gradient(160deg,#161c27 0%,#131c2e 100%);}
    .card::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(148,163,184,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.08) 1px,transparent 1px);background-size:48px 48px;
      -webkit-mask-image:radial-gradient(ellipse 75% 85% at 78% 22%, #000, transparent 78%);mask-image:radial-gradient(ellipse 75% 85% at 78% 22%, #000, transparent 78%);}
    .content{position:relative;display:flex;flex-direction:column;justify-content:space-between;height:100%}
    .top{display:flex;align-items:center;justify-content:space-between}
    .brand{display:flex;align-items:center;gap:16px}
    .mark{display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:13px;background:#11161f;border:1px solid #334155;font-family:"JetBrains Mono",monospace;font-size:17px;font-weight:700;letter-spacing:-.04em}
    .mark span{color:#a9c4ff}
    .brand-name{font-size:21px;font-weight:700;letter-spacing:-.02em;line-height:1.2}
    .brand-role{font-family:"JetBrains Mono",monospace;font-size:12.5px;color:#94a3b8;margin-top:3px}
    .pill{display:inline-flex;align-items:center;gap:9px;padding:9px 16px;border-radius:999px;border:1px solid #334155;background:rgba(15,23,42,.55);font-family:"JetBrains Mono",monospace;font-size:13px;font-weight:600;color:#cbd5e1}
    .dot{width:8px;height:8px;border-radius:50%;background:#34d399;box-shadow:0 0 0 4px rgba(52,211,153,.18)}
    .mid{max-width:740px}
    .eyebrow{font-family:"JetBrains Mono",monospace;font-size:14px;font-weight:600;color:#a9c4ff;margin-bottom:18px}
    h1{font-size:66px;line-height:1.06;font-weight:770;letter-spacing:-.038em;text-wrap:balance}
    h1 .m,h1 .d,h1 .g{font-family:"Instrument Serif",serif;font-style:italic;font-weight:400;font-size:1.12em} h1 .m{color:#ff8a5c} h1 .d{color:#8fb4ff} h1 .g{color:#3fd39b}
    .bottom{display:flex;align-items:flex-end;justify-content:space-between;gap:24px}
    .meta{font-size:17px;color:#cbd5e1;line-height:1.5}
    .meta strong{color:#f5f6f3;font-weight:600}
    .url{font-family:"JetBrains Mono",monospace;font-size:15px;font-weight:600;color:#94a3b8;white-space:nowrap}
    .art{position:absolute;right:64px;top:120px;opacity:.85}
  </style></head><body>
    <div class="card"><div class="content">
      <div class="top">
        <div class="brand">
          <div class="mark"><span>{</span>VJ<span>}</span></div>
          <div><div class="brand-name">Vikas Jaiswal</div><div class="brand-role">JAVA SPRING BOOT BACKEND DEVELOPER</div></div>
        </div>
        <div class="pill">Available for backend roles</div>
      </div>
      <svg class="art" width="310" height="200" viewBox="0 0 310 200" fill="none" aria-hidden="true">
        <path d="M36 100 H108 M108 100 C150 100 150 34 196 34 H262 M108 100 H262 M108 100 C150 100 150 166 196 166 H262" stroke="#334155" stroke-width="1.6"/>
        <path d="M108 100 C150 100 150 34 196 34" stroke="#a9c4ff" stroke-width="2.2" stroke-dasharray="8 10" stroke-linecap="round"/>
        <path d="M108 100 H190" stroke="#8aaeff" stroke-width="2.2" stroke-dasharray="8 12" stroke-linecap="round"/>
        <rect x="14" y="82" width="36" height="36" rx="9" fill="#11161f" stroke="#a9c4ff" stroke-opacity=".55"/>
        <circle cx="32" cy="100" r="5" fill="#a9c4ff"/>
        <rect x="238" y="18" width="58" height="32" rx="8" fill="#11161f" stroke="#334155"/>
        <rect x="238" y="84" width="58" height="32" rx="8" fill="#11161f" stroke="#334155"/>
        <rect x="238" y="150" width="58" height="32" rx="8" fill="#11161f" stroke="#334155"/>
        <circle cx="252" cy="34" r="3.5" fill="#a9c4ff"/><circle cx="252" cy="100" r="3.5" fill="#8aaeff"/><circle cx="252" cy="166" r="3.5" fill="#34d399"/>
        <path d="M263 34 H284 M263 100 H284 M263 166 H284" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <div class="mid">
        <div class="eyebrow">Backend engineer in Mumbai, India</div>
        <h1>I build the backends that move <span class="m">money,</span> <span class="d">data,</span> and <span class="g">messages.</span></h1>
      </div>
      <div class="bottom">
        <div class="meta"><strong>5+ years</strong> in FinTech, healthcare, EdTech and logistics</div>
        <div class="url">vikas794.github.io</div>
      </div>
    </div></div>
  </body></html>`;
}

function resumeHtml(port) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
    ${fontFaces(port)}
    *{box-sizing:border-box;margin:0;padding:0}
    html,body{width:1200px;height:630px;overflow:hidden}
    body{font-family:"Overpass",system-ui,sans-serif;background:#f5f6f3;color:#11161f}
    .card{position:relative;width:1200px;height:630px;padding:52px 64px 46px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;
      background:radial-gradient(680px 380px at 96% 0%, rgba(143,180,255,.2), transparent 62%),radial-gradient(520px 360px at 0% 100%, rgba(138,174,255,.16), transparent 65%),#f5f6f3;}
    .card::before{content:"";position:absolute;left:0;top:0;bottom:0;width:12px;background:linear-gradient(180deg,#a9c4ff 0%,#8aaeff 55%,#ff5c28 100%)}
    .top{display:flex;align-items:center;justify-content:space-between}
    .brand{display:flex;align-items:center;gap:16px}
    .mark{display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:13px;background:#11161f;border:1px solid #334155;color:#f5f6f3;font-family:"JetBrains Mono",monospace;font-size:17px;font-weight:700;letter-spacing:-.04em}
    .mark span{color:#a9c4ff}
    .doc-label{font-family:"JetBrains Mono",monospace;font-size:14px;font-weight:700;color:#475569}
    .pill{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;border:1px solid #cbd5e1;background:#ffffff;font-family:"JetBrains Mono",monospace;font-size:13px;font-weight:600;color:#334155}
    .mid h1{font-size:68px;line-height:1.02;font-weight:780;letter-spacing:-.04em}
    .role{margin-top:12px;font-size:25px;font-weight:600;letter-spacing:-.015em;color:#334155}
    .chips{display:flex;flex-wrap:wrap;gap:9px;margin-top:20px}
    .chip{padding:7px 13px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;font-family:"JetBrains Mono",monospace;font-size:13px;font-weight:600;color:#334155}
    .chip.accent{border-color:#11161f;background:#11161f;color:#f5f6f3}
    .metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
    .metric{padding:16px 18px;border-radius:14px;border:1px solid #334155;background:linear-gradient(160deg,#161c27 0%,#162033 100%);color:#f5f6f3}
    .metric-value{font-family:"JetBrains Mono",monospace;font-size:32px;font-weight:700;letter-spacing:-.04em;line-height:1.05;color:#a9c4ff}
    .metric-label{margin-top:6px;font-size:13px;line-height:1.35;color:#cbd5e1}
    .bottom{display:flex;align-items:center;justify-content:space-between;gap:20px;padding-top:14px;border-top:1px solid #e2e8f0}
    .meta{font-size:15px;color:#475569}
    .meta strong{color:#11161f;font-weight:650}
    .url{font-family:"JetBrains Mono",monospace;font-size:14px;font-weight:600;color:#475569;white-space:nowrap}
  </style></head><body>
    <div class="card">
      <div class="top">
        <div class="brand">
          <div class="mark"><span>{</span>VJ<span>}</span></div>
          <div class="doc-label">Java backend résumé</div>
        </div>
        <div class="pill">vikas794.github.io/resume/</div>
      </div>
      <div class="mid">
        <h1>Vikas Jaiswal</h1>
        <div class="role">Java Spring Boot Backend Developer</div>
        <div class="chips">
          <span class="chip accent">5+ Years</span>
          <span class="chip">Java 8–25</span>
          <span class="chip">Spring Boot</span>
          <span class="chip">Azure Certified (AZ-900, DP-900)</span>
          <span class="chip">Mumbai, India</span>
        </div>
      </div>
      <div class="metrics">
        <div class="metric"><div class="metric-value">+30%</div><div class="metric-label">API throughput</div></div>
        <div class="metric"><div class="metric-value">−150ms</div><div class="metric-label">Response latency</div></div>
        <div class="metric"><div class="metric-value">2x</div><div class="metric-label">Faster reports</div></div>
        <div class="metric"><div class="metric-value">−40%</div><div class="metric-label">Integration time</div></div>
      </div>
      <div class="bottom">
        <div class="meta"><strong>WEQ Technologies</strong>, <strong>Medify Nexus</strong>, <strong>Wipro</strong></div>
        <div class="url">Verified outcomes, measured on the project</div>
      </div>
    </div>
  </body></html>`;
}

function architectureHtml(port) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
    ${fontFaces(port)}
    *{box-sizing:border-box;margin:0;padding:0}
    html,body{width:1200px;height:630px;overflow:hidden}
    body{font-family:"Overpass",system-ui,sans-serif;background:#11161f;color:#f5f6f3}
    .card{position:relative;width:1200px;height:630px;padding:54px 64px 48px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;
      background:radial-gradient(760px 420px at 86% 4%, rgba(143,180,255,.15), transparent 62%),radial-gradient(620px 400px at 0% 100%, rgba(138,174,255,.12), transparent 65%),linear-gradient(160deg,#161c27 0%,#131c2e 100%);}
    .card::before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(148,163,184,.1) 1px,transparent 1px),linear-gradient(90deg,rgba(148,163,184,.1) 1px,transparent 1px);background-size:40px 40px;
      -webkit-mask-image:radial-gradient(ellipse 85% 90% at 65% 30%, #000, transparent 85%);mask-image:radial-gradient(ellipse 85% 90% at 65% 30%, #000, transparent 85%);}
    .content{position:relative;display:flex;flex-direction:column;justify-content:space-between;height:100%}
    .top{display:flex;align-items:center;justify-content:space-between}
    .brand{display:flex;align-items:center;gap:16px}
    .mark{display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:13px;background:#11161f;border:1px solid #334155;font-family:"JetBrains Mono",monospace;font-size:17px;font-weight:700;letter-spacing:-.04em}
    .mark span{color:#a9c4ff}
    .brand-name{font-size:21px;font-weight:700;letter-spacing:-.02em;line-height:1.2}
    .brand-role{font-family:"JetBrains Mono",monospace;font-size:12.5px;color:#94a3b8;margin-top:3px}
    .pill{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;border:1px solid #334155;background:rgba(15,23,42,.55);font-family:"JetBrains Mono",monospace;font-size:13px;font-weight:600;color:#cbd5e1}
    .mid{max-width:640px}
    .eyebrow{font-family:"JetBrains Mono",monospace;font-size:14px;font-weight:600;color:#a9c4ff;margin-bottom:18px}
    h1{font-size:62px;line-height:1.06;font-weight:770;letter-spacing:-.038em}
    h1 .dim{color:#94a3b8}
    .sub{margin-top:18px;font-size:18px;line-height:1.55;color:#cbd5e1;max-width:56ch}
    .bottom{display:flex;align-items:center;justify-content:space-between;gap:24px}
    .tags{display:flex;flex-wrap:wrap;gap:8px}
    .tag{padding:7px 12px;border-radius:8px;border:1px solid #334155;background:rgba(15,23,42,.55);font-family:"JetBrains Mono",monospace;font-size:12.5px;font-weight:600;color:#cbd5e1}
    .url{font-family:"JetBrains Mono",monospace;font-size:15px;font-weight:600;color:#94a3b8;white-space:nowrap}
    .art{position:absolute;right:52px;top:142px;opacity:.95}
  </style></head><body>
    <div class="card"><div class="content">
      <div class="top">
        <div class="brand">
          <div class="mark"><span>{</span>VJ<span>}</span></div>
          <div><div class="brand-name">Vikas Jaiswal</div><div class="brand-role">JAVA SPRING BOOT BACKEND DEVELOPER</div></div>
        </div>
        <div class="pill">Code &amp; System Architecture</div>
      </div>
      <svg class="art" width="370" height="300" viewBox="0 0 370 300" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="358" height="288" rx="18" fill="#11161f" fill-opacity=".72" stroke="#334155"/>
        <text x="28" y="36" fill="#94a3b8" font-family="'JetBrains Mono',monospace" font-size="11" font-weight="600">One-to-many fan-out</text>
        <path d="M62 86 H126 M126 86 C172 86 172 60 214 60 H320 M126 86 H320 M126 86 C172 86 172 112 214 112 H320" stroke="#334155" stroke-width="1.8"/>
        <path d="M126 86 C172 86 172 60 214 60" stroke="#a9c4ff" stroke-width="2.4" stroke-dasharray="9 11" stroke-linecap="round"/>
        <path d="M126 86 H304" stroke="#8aaeff" stroke-width="2.4" stroke-dasharray="9 13" stroke-linecap="round"/>
        <rect x="28" y="68" width="36" height="36" rx="9" fill="#162033" stroke="#a9c4ff" stroke-opacity=".6"/>
        <circle cx="46" cy="86" r="5" fill="#a9c4ff"/>
        <circle cx="322" cy="60" r="5" fill="#a9c4ff"/><circle cx="322" cy="86" r="5" fill="#8aaeff"/><circle cx="322" cy="112" r="5" fill="#34d399"/>
        <line x1="28" y1="140" x2="342" y2="140" stroke="#1f2937" stroke-width="1.5"/>
        <text x="28" y="170" fill="#94a3b8" font-family="'JetBrains Mono',monospace" font-size="11" font-weight="600">Pipeline split</text>
        <rect x="28" y="188" width="92" height="20" rx="6" fill="#162033" stroke="#fda4af" stroke-opacity=".5"/>
        <rect x="132" y="188" width="210" height="20" rx="6" fill="#162033" stroke="#334155"/>
        <rect x="46" y="192" width="22" height="12" rx="3" fill="#fb7185"/><rect x="80" y="192" width="22" height="12" rx="3" fill="#fb7185"/>
        <rect x="150" y="192" width="22" height="12" rx="3" fill="#a9c4ff"/><rect x="190" y="192" width="22" height="12" rx="3" fill="#34d399"/><rect x="252" y="192" width="22" height="12" rx="3" fill="#34d399"/>
        <rect x="28" y="222" width="92" height="16" rx="6" fill="#162033" stroke="#fdba74" stroke-opacity=".5"/>
        <rect x="132" y="220" width="210" height="44" rx="8" fill="#162033" stroke="#334155"/>
        <rect x="150" y="234" width="22" height="12" rx="3" fill="#34d399"/><rect x="182" y="234" width="22" height="12" rx="3" fill="#a9c4ff"/><rect x="214" y="234" width="22" height="12" rx="3" fill="#8aaeff"/>
        <rect x="270" y="228" width="56" height="28" rx="7" fill="#0b0c0e" stroke="#334155"/>
        <text x="284" y="246" fill="#a5f3fc" font-family="'JetBrains Mono',monospace" font-size="9" font-weight="600">DB</text>
      </svg>
      <div class="mid">
        <div class="eyebrow">Deep dives, patterns and decision logs</div>
        <h1>Code &amp; System <span class="dim">Architecture Notes</span></h1>
        <p class="sub">WebSocket market-tick fan-out, async healthcare batching, parameterized HQL &amp; method-level RBAC</p>
      </div>
      <div class="bottom">
        <div class="tags">
          <span class="tag">8 confirmed capabilities</span>
          <span class="tag">Simplified code</span>
          <span class="tag">Atlas, a personal project</span>
        </div>
        <div class="url">vikas794.github.io/code-architecture</div>
      </div>
    </div></div>
  </body></html>`;
}

function icoFromPng(png, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);
  return Buffer.concat([header, entry, png]);
}

async function main() {
  const server = await startServer();
  const port = server.address().port;
  const executablePath = await findChromium();
  const browser = await chromium.launch({ executablePath, headless: true });

  try {
    const cardPage = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    const cards = [
      ["og-portfolio-preview.png", portfolioHtml(port)],
      ["og-resume-preview.png", resumeHtml(port)],
      ["og-architecture-preview.png", architectureHtml(port)],
    ];
    for (const [file, html] of cards) {
      await cardPage.setContent(html, { waitUntil: "load" });
      await cardPage.evaluate(() => document.fonts.ready);
      await cardPage.waitForTimeout(120);
      await cardPage.screenshot({ path: path.join(assetsDir, file), clip: { x: 0, y: 0, width: 1200, height: 630 } });
      console.log(`wrote public/assets/${file}`);
    }

    const faviconSource = await readFile(path.join(publicDir, "favicon.svg"), "utf8");
    const iconSizes = [
      { file: "apple-touch-icon.png", size: 180 },
      { file: "favicon.png", size: 64 },
    ];
    for (const { file, size } of iconSizes) {
      const iconPage = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
      await iconPage.setContent(
        `<!doctype html><html><head><meta charset="utf-8"><style>${fontFaces(port)}html,body{margin:0;width:${size}px;height:${size}px;overflow:hidden;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style></head><body>${faviconSource}</body></html>`,
        { waitUntil: "load" },
      );
      await iconPage.evaluate(() => document.fonts.ready);
      await iconPage.waitForTimeout(80);
      await iconPage.screenshot({ path: path.join(publicDir, file), omitBackground: true });
      await iconPage.close();
      console.log(`wrote public/${file}`);
    }

    const icoPage = await browser.newPage({ viewport: { width: 32, height: 32 }, deviceScaleFactor: 1 });
    await icoPage.setContent(
      `<!doctype html><html><head><meta charset="utf-8"><style>${fontFaces(port)}html,body{margin:0;width:32px;height:32px;overflow:hidden;background:transparent}svg{display:block;width:32px;height:32px}</style></head><body>${faviconSource}</body></html>`,
      { waitUntil: "load" },
    );
    await icoPage.evaluate(() => document.fonts.ready);
    await icoPage.waitForTimeout(80);
    const png32 = await icoPage.screenshot({ omitBackground: true });
    await icoPage.close();
    await writeFile(path.join(publicDir, "favicon.ico"), icoFromPng(png32, 32));
    console.log("wrote public/favicon.ico");
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
