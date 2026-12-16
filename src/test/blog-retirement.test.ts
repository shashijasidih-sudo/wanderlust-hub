import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { MIGRATED_GUIDES } from "@/data/migratedGuides";
import { LEGACY_REDIRECTS } from "@/data/legacyRedirects";

const ORIGIN = "https://yellodae.com";
const htaccess = readFileSync("public/.htaccess", "utf8");
const sitemap = readFileSync("public/sitemap.xml", "utf8");
const app = readFileSync("src/App.tsx", "utf8");
const sitemapPaths = new Set([...sitemap.matchAll(/<loc>https:\/\/yellodae\.com([^<]*)<\/loc>/g)].map((m) => m[1]));

/** Old address -> final address for everything that ever lived under /blog/ in this migration. */
const EXPECTED: Record<string, string> = {
  "/blog/": "/destination-guides/",
  "/blog/airport-transfer-thailand/": "/thailand/destination-guides/airport-transfer-booking-thailand/",
  "/blog/top-phuket-tours/": "/thailand/phuket/destination-guides/activity/top-phuket-island-tours/",
  ...Object.fromEntries(MIGRATED_GUIDES.map((g) => [g.from, g.to])),
};

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) return name === "test" ? [] : sourceFiles(file);
    return /\.(ts|tsx)$/.test(name) ? [file] : [];
  });

describe("retired /blog/ addresses", () => {
  it("permanently redirects all 23 old addresses, with or without a trailing slash, straight to a sitemap page", () => {
    expect(Object.keys(EXPECTED)).toHaveLength(23);
    for (const [from, to] of Object.entries(EXPECTED)) {
      const rule = `RedirectMatch 301 ^${from.replace(/\/$/, "")}/?$ ${ORIGIN}${to}`;
      expect(htaccess.split("\n"), from).toContain(rule);
      expect(sitemapPaths.has(to), to).toBe(true);
      expect(to.startsWith("/blog/"), to).toBe(false);
    }
  });

  it("never redirects a /blog/ address to another /blog/ address or to an address that redirects again", () => {
    const targets = [...htaccess.matchAll(/^Redirect(?:Match)? 301 \S*\/blog\S* (\S+)$/gm)].map((m) => m[1]);
    expect(targets.length).toBeGreaterThanOrEqual(23);
    for (const target of targets) {
      expect(target.startsWith(`${ORIGIN}/`), target).toBe(true);
      expect(sitemapPaths.has(target.slice(ORIGIN.length)), target).toBe(true);
    }
    for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
      if (from.startsWith("/blog/")) expect(to.startsWith("/blog/"), from).toBe(false);
    }
  });

  it("keeps no /blog/ page in the sitemap and no page served at a /blog/ address", () => {
    expect([...sitemapPaths].filter((p) => p.startsWith("/blog"))).toEqual([]);
    const blogRoutes = [...app.matchAll(/<Route path="(\/blog[^"]*)" element=\{<(\w+)/g)];
    expect(blogRoutes.length).toBeGreaterThan(0);
    for (const [, path, element] of blogRoutes) expect(element, path).toBe("Navigate");
  });

  it("has no internal link left pointing at a /blog/ address", () => {
    const allowed = new Set(["src/App.tsx", "src/data/migratedGuides.ts", "src/data/legacyRedirects.ts"]);
    const offenders = sourceFiles("src")
      .filter((file) => !allowed.has(file))
      .filter((file) => /["'`(]\/blog(\/[a-z0-9-]*)?\/?["'`)#?]/.test(readFileSync(file, "utf8")));
    expect(offenders).toEqual([]);
  });
});
