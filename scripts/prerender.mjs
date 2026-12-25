#!/usr/bin/env node
/**
 * Postbuild static-prerender helper.
 *
 * For every URL in public/sitemap.xml, writes a copy of dist/index.html
 * to dist/<path>/index.html. This means:
 *
 *  - The hosting layer serves a real HTML file at every priority URL
 *    (no SPA fallback round-trip → faster TTFB, better CWV).
 *  - Crawlers and social previewers get a valid 200 + HTML at the
 *    canonical URL; Helmet then sets per-route head once React hydrates
 *    (Googlebot executes JS, so canonical/title/JSON-LD are seen).
 *
 * Run after `vite build`:  node scripts/prerender.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { collectBlogMeta } from "./blogMeta.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DIST = resolve(ROOT, "dist");
const SITEMAP = resolve(ROOT, "public/sitemap.xml");
const INDEX = resolve(DIST, "index.html");

if (!existsSync(INDEX)) {
  console.error(`[prerender] dist/index.html not found — run 'vite build' first.`);
  process.exit(1);
}
if (!existsSync(SITEMAP)) {
  console.error(`[prerender] public/sitemap.xml not found.`);
  process.exit(1);
}

const baseHtml = readFileSync(INDEX, "utf8");
const xml = readFileSync(SITEMAP, "utf8");
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

/**
 * LCP preload map: route pathname -> { desktop, mobile } source asset paths.
 * Hashed output filenames are resolved from the Vite build manifest, so the
 * preload always points at the exact file the app will request (no duplicate
 * download, no stale hash). Only routes listed here get a preload tag.
 */
const LCP_ASSETS = {
  "/": {
    desktop: "src/assets/hero-thailand-beach.jpg",
    mobile: "src/assets/hero-thailand-beach-mobile.webp",
  },
};

let manifest = {};
for (const candidate of ["dist/.vite/manifest.json", "dist/manifest.json"]) {
  const p = resolve(ROOT, candidate);
  if (existsSync(p)) {
    manifest = JSON.parse(readFileSync(p, "utf8"));
    break;
  }
}

function resolveAsset(srcPath) {
  const entry = manifest[srcPath];
  if (entry && entry.file) return "/" + entry.file;
  return null;
}

function withPreload(html, pathname) {
  const spec = LCP_ASSETS[pathname];
  if (!spec) return html;
  const desktop = resolveAsset(spec.desktop);
  const mobile = resolveAsset(spec.mobile);
  const tags = [];
  if (mobile) {
    tags.push(
      `<link rel="preload" as="image" href="${mobile}" type="image/webp" fetchpriority="high" media="(max-width: 768px)">`
    );
  }
  if (desktop) {
    tags.push(
      `<link rel="preload" as="image" href="${desktop}" type="image/webp" fetchpriority="high" media="(min-width: 769px)">`
    );
  }
  if (!tags.length) return html;
  return html.replace("</head>", `    ${tags.join("\n    ")}\n  </head>`);
}

/**
 * Above-the-fold static shell.
 *
 * The app is a client-rendered SPA, so without this the first paint waits for
 * the JS bundle to download, parse and mount — pushing LCP past 6s on a
 * throttled connection. Injecting a tiny, inline-styled shell (brand bar +
 * page H1 + subtitle + card skeletons) into #root gives the browser a real
 * LCP candidate within a few hundred ms. React's createRoot() clears the
 * container on its first commit, so the shell disappears the moment the real
 * UI is ready. No routing, analytics or SEO behaviour changes: Helmet still
 * owns the head, and the H1 text matches the page's own topic.
 */
const TITLE_OVERRIDES = {
  "/singapore-activities/": ["Singapore Tours & Activities", "Attraction tickets, theme parks and private transfers — booked in minutes."],
  "/singapore/transfers/": ["Singapore Airport Transfers", "Private Changi Airport pickups and drop-offs with meet & greet."],
  "/thailand/": ["Thailand Tours & Activities", "Bangkok, Phuket, Krabi, Pattaya and Koh Samui experiences for Indian travellers."],
  "/dubai-activities/": ["Dubai Tours & Activities", "Desert safaris, city tours and attraction tickets across Dubai."],
  "/japan/": ["Japan Tours & Activities", "Curated Japan experiences, tickets and transfers."],
  "/thailand/bangkok-activities/": ["Bangkok Tours & Activities", "Temples, cruises, shows and day trips with hotel transfers."],
  "/thailand/phuket-activities/": ["Phuket Tours & Activities", "Island hopping, speedboat tours and Phuket attraction tickets."],
  "/thailand/krabi-activities/": ["Krabi Tours & Activities", "Four Islands, Phi Phi and Hong Island tours with transfers."],
  "/thailand/pattaya-activities/": ["Pattaya Tours & Activities", "Coral Island, shows and Pattaya day tours with transfers."],
  "/thailand/koh-samui-activities/": ["Koh Samui Tours & Activities", "Island tours, snorkelling trips and Koh Samui transfers."],
  "/thailand/chiang-mai-activities/": ["Chiang Mai Tours & Activities", "Elephant sanctuaries, temples and Chiang Mai day tours."],
};

const titleCase = (s) =>
  s
    .split("-")
    .map((w) => (w.length > 2 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");

function shellFor(pathname) {
  const override = TITLE_OVERRIDES[pathname];
  let heading, sub;
  if (override) {
    [heading, sub] = override;
  } else {
    const segs = pathname.split("/").filter(Boolean);
    if (!segs.length) return null;
    heading = titleCase(segs[segs.length - 1]);
    sub = "Book with Yellodae Trails — instant confirmation and 24/7 WhatsApp support.";
  }
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return `<div id="pp-shell" style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#0f172a">
      <div style="height:64px;border-bottom:1px solid #e8ecea;display:flex;align-items:center;padding:0 16px;font-weight:700;font-size:18px;color:#2e6b57">Yellodae Trails</div>
      <div style="max-width:1200px;margin:0 auto;padding:28px 16px 0">
        <h1 style="margin:0 0 10px;font-size:32px;line-height:1.15;font-weight:800;letter-spacing:-0.5px">${esc(heading)}</h1>
        <p style="margin:0 0 22px;font-size:15px;line-height:1.5;color:#5a6b64;max-width:640px">${esc(sub)}</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px">
          <div style="height:230px;border-radius:14px;background:#eef2f0"></div>
          <div style="height:230px;border-radius:14px;background:#eef2f0"></div>
          <div style="height:230px;border-radius:14px;background:#eef2f0"></div>
          <div style="height:230px;border-radius:14px;background:#eef2f0"></div>
        </div>
      </div>
    </div>`;
}


/**
 * Article (blog) shell.
 *
 * Blog URLs get the real article header — hero image, category pill, H1,
 * author/date/read-time and breadcrumb — instead of the generic 4-card
 * listing skeleton, so the first paint is meaningful content and the hero is
 * the LCP element. Markup mirrors BlogArticleLayout's hero (same heights,
 * font sizes, spacing) so React's first commit replaces it without shift.
 */
const BLOG_META = collectBlogMeta();

function blogShell(pathname) {
  const meta = BLOG_META[pathname];
  if (!meta) return null;
  const esc = (t) => String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const hero = meta.heroSrc ? resolveAsset(meta.heroSrc) : null;
  const img = hero
    ? `<img src="${hero}" alt="${esc(meta.heroAlt)}" width="1600" height="900" fetchpriority="high" decoding="sync" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">`
    : "";
  return `<div id="pp-shell" style="font-family:ui-sans-serif,system-ui,-apple-system,'Segoe UI',sans-serif;color:#0f172a">
      <style>#pp-shell .pp-hero{height:50vh}#pp-shell h1{font-size:30px}@media(min-width:768px){#pp-shell .pp-hero{height:60vh}#pp-shell h1{font-size:48px}}</style>
      <div style="height:64px;border-bottom:1px solid #e8ecea;display:flex;align-items:center;padding:0 16px;font-weight:700;font-size:18px;color:#2e6b57">Yellodae Trails</div>
      <div class="pp-hero" style="position:relative;overflow:hidden">
        ${img}
        <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.8),rgba(0,0,0,.4),transparent)"></div>
        <div style="position:absolute;left:0;right:0;bottom:0;padding:24px;max-width:1400px;margin:0 auto">
          <span style="display:inline-block;background:#2e6b57;color:#fff;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:4px 12px;border-radius:9999px;margin-bottom:16px">${esc(meta.category)}</span>
          <h1 style="margin:0 0 16px;font-weight:700;line-height:1.15;color:#fff;max-width:48rem">${esc(meta.title)}</h1>
          <div style="display:flex;flex-wrap:wrap;gap:16px;color:rgba(255,255,255,.8);font-size:14px">
            <span>Monika Barnwal</span><span>${esc(meta.date)}</span><span>${esc(meta.readTime)}</span>
          </div>
        </div>
      </div>
      <div style="max-width:1400px;margin:0 auto;padding:32px 16px">
        <p style="margin:0;font-size:14px;color:#5a6b64">Home / Guides / ${esc(meta.title)}</p>
      </div>
    </div>`;
}

function blogPreload(html, pathname) {
  const meta = BLOG_META[pathname];
  if (!meta || !meta.heroSrc) return html;
  const hero = resolveAsset(meta.heroSrc);
  if (!hero) return html;
  return html.replace(
    "</head>",
    `    <link rel="preload" as="image" href="${hero}" fetchpriority="high">\n  </head>`
  );
}

function withShell(html, pathname) {
  // This poster article reserves its final artwork in React, never a mismatched static hero.
  if (pathname === "/thailand/destination-guides/airport-transfers-international-transport/") return html;
  // Only articles have a real-content shell; never inject generic card skeletons.
  const shell = blogShell(pathname);
  if (!shell) return html;
  return html.replace(/<div id="root">\s*<\/div>/, `<div id="root">${shell}</div>`);
}

// Every indexable sitemap page gets its own canonical, title and description
// in the initial HTML. data-rh lets Helmet replace these tags on hydration
// instead of adding duplicates. Sources, in priority order: blog source props,
// hand-written fallbacks (pages without their own <Seo>), the rendered-head
// snapshot in scripts/seo-meta.json. Private/account pages get no canonical.
const ORIGIN = "https://yellodae.com";
const SEO_SNAPSHOT = JSON.parse(readFileSync(resolve(__dirname, "seo-meta.json"), "utf8"));
const SEO_FALLBACK = JSON.parse(readFileSync(resolve(ROOT, "src/data/seoFallbackMeta.json"), "utf8"));
const PRIVATE_PATHS = new Set(SEO_SNAPSHOT.private);
const missingMeta = [];

function headMetaFor(pathname) {
  if (SEO_FALLBACK[pathname]) return { ...SEO_FALLBACK[pathname], type: BLOG_META[pathname] ? "article" : "website" };
  const blog = BLOG_META[pathname];
  if (blog) return { title: blog.metaTitle || blog.title, description: blog.description, type: "article" };
  const meta = SEO_FALLBACK[pathname] || SEO_SNAPSHOT.pages[pathname];
  if (meta) return { ...meta, type: "website" };
  missingMeta.push(pathname);
  const segs = pathname.split("/").filter(Boolean);
  const title = `${titleCase(segs[segs.length - 1] || "")} | Yellodae Trails`;
  return { title, description: null, type: "website" };
}

function withPageHead(html, pathname) {
  if (PRIVATE_PATHS.has(pathname)) {
    // Account/utility pages: keep out of search results.
    return html
      .replace(/<meta\b[^>]*name=["']robots["'][^>]*>\s*/gi, "")
      .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>\s*/gi, "")
      .replace("</head>", '<meta name="robots" content="noindex,nofollow" data-rh="true" />\n</head>');
  }
  const meta = headMetaFor(pathname);
  const escape = (value) => String(value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const title = escape(meta.title);
  const url = `${ORIGIN}${pathname.endsWith("/") ? pathname : pathname + "/"}`;
  const keepDescription = !meta.description;
  const description = meta.description ? escape(meta.description) : null;
  const strip = keepDescription
    ? "og:title|og:type|og:url|twitter:title|twitter:card|twitter:url"
    : "description|og:title|og:description|og:type|og:url|twitter:title|twitter:description|twitter:card|twitter:url";
  const tags = [
    `<title data-rh="true">${title}</title>`,
    description && `<meta data-rh="true" name="description" content="${description}">`,
    `<link data-rh="true" rel="canonical" href="${url}">`,
    `<meta data-rh="true" property="og:title" content="${title}">`,
    description && `<meta data-rh="true" property="og:description" content="${description}">`,
    `<meta data-rh="true" property="og:type" content="${meta.type}">`,
    `<meta data-rh="true" property="og:url" content="${url}">`,
    `<meta data-rh="true" name="twitter:card" content="summary_large_image">`,
    `<meta data-rh="true" name="twitter:title" content="${title}">`,
    description && `<meta data-rh="true" name="twitter:description" content="${description}">`,
    `<meta data-rh="true" name="twitter:url" content="${url}">`,
  ].filter(Boolean);
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace(new RegExp(`<meta\\b[^>]*(?:name|property)=["'](?:${strip})["'][^>]*>`, "gi"), "")
    .replace("</head>", `${tags.join("\n")}\n</head>`);
}

// Homepage: preload the final hero image, but keep #root empty until React
// mounts. A static image-first shell causes a visible flash before the real
// header, search controls and navigation appear.
writeFileSync(
  INDEX,
  withPreload(baseHtml, "/")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, "")
    .replace("</head>", `<link data-rh="true" rel="canonical" href="${ORIGIN}/">\n</head>`)
);


let written = 0;
// Private account pages are not in the sitemap but still get a static noindex copy.
for (const loc of [...locs, ...SEO_SNAPSHOT.private.map((p) => ORIGIN + p)]) {
  let pathname;
  try { pathname = new URL(loc).pathname; } catch { continue; }
  if (pathname === "/" || pathname === "") continue;
  const trimmed = pathname.replace(/^\/+|\/+$/g, "");
  if (!trimmed) continue;
  const outDir = join(DIST, trimmed);
  const outFile = join(outDir, "index.html");
  // Don't overwrite real built assets/files
  if (existsSync(outFile)) continue;
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, withPageHead(withShell(blogPreload(withPreload(baseHtml, pathname), pathname), pathname), pathname));
  written++;
}

// Unknown addresses: the server answers 404 (410 for retired pages) with this
// file. It is the app shell with no canonical and a noindex tag, so the app
// still starts and shows its Page Not Found screen.
writeFileSync(
  join(DIST, "404.html"),
  baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, '<title data-rh="true">Page Not Found (404) | Yellodae Trails</title>')
    .replace(/<meta\b[^>]*name=["']robots["'][^>]*>\s*/gi, "")
    .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace("</head>", '<meta name="robots" content="noindex,nofollow" data-rh="true" />\n</head>')
);

if (missingMeta.length) console.warn(`[prerender] ${missingMeta.length} pages lack title/description metadata (add them to scripts/seo-meta.json): ${missingMeta.join(", ")}`);
console.log(`[prerender] wrote ${written} static HTML files for ${locs.length} sitemap URLs.`);


