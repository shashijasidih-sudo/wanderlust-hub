import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";

// The server only answers 200 for a real file (a prerendered page) or for the
// app screens named in the .htaccess allow-list; everything else is a real 404.
const htaccess = readFileSync("public/.htaccess", "utf8");
const app = readFileSync("src/App.tsx", "utf8");
const sitemap = new Set([...readFileSync("public/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/yellodae\.com([^<]*)<\/loc>/g)].map((m) => m[1]));
const privatePages = new Set<string>(JSON.parse(readFileSync("scripts/seo-meta.json", "utf8")).private);

const allowLine = htaccess.split("\n").find((l) => /^\s*RewriteRule \^\(auth\|/.test(l)) ?? "";
const allow = new RegExp(allowLine.trim().split(/\s+/)[1] ?? "$^");
const serverRules = htaccess
  .split("\n")
  .map((l) => l.trim().match(/^RedirectMatch 301 (\S+) \S+$/) ?? l.trim().match(/^Redirect 301 (\S+) \S+$/))
  .filter((m): m is RegExpMatchArray => !!m)
  .map((m) => (m[0].startsWith("RedirectMatch") ? new RegExp(m[1]) : new RegExp(`^${m[1]}`)));
const redirected = (path: string) => serverRules.some((re) => re.test(path));

const routes = [...app.matchAll(/<Route\s+path="([^"]+)"\s+element=\{(.*?)\}\s*\/>/g)].map((m) => ({
  path: m[1],
  navigate: /<Navigate\b/.test(m[2]),
}));
const withSlash = (p: string) => (p.endsWith("/") ? p : `${p}/`);

describe("server status for app addresses", () => {
  it("no longer hands every unknown address to the app with 200", () => {
    expect(htaccess).not.toMatch(/^\s*RewriteRule \^ index\.html \[L\]/m);
    expect(htaccess).toContain("ErrorDocument 404 /404.html");
    expect(readFileSync("scripts/prerender.mjs", "utf8")).toContain('join(DIST, "404.html")');
  });

  it("serves every real app screen: prerendered, or on the allow-list", () => {
    const unserved = routes
      .filter((r) => !r.navigate && r.path !== "*")
      .filter((r) => {
        const sample = r.path.replace(/:[A-Za-z]+/g, "YT-ABC123");
        if (sitemap.has(withSlash(r.path)) || privatePages.has(withSlash(r.path))) return false;
        return !allow.test(sample.replace(/^\//, ""));
      })
      .map((r) => r.path);
    expect(unserved).toEqual([]);
  });

  it("keeps sign-in, checkout and booking screens on the allow-list in both slash forms", () => {
    for (const p of ["auth", "auth/", "auth/callback", "auth/callback/", "payment-information/", "booking-confirmed/", "booking-history/", "quick-pay/", "admin/", "booking/YT-ABC123", "booking/YT-ABC123/"]) {
      expect(allow.test(p), p).toBe(true);
    }
    for (const p of ["", "authx/", "booking/", "booking/a/b", "admin/users/", "thailand/not-a-page/"]) {
      expect(allow.test(p), p).toBe(false);
    }
  });

  it("backs every in-app redirect with a server 301 so it never becomes a 404", () => {
    const missing = routes
      .filter((r) => r.navigate)
      .filter((r) => !redirected(r.path) && !sitemap.has(withSlash(r.path)))
      .map((r) => r.path);
    expect(missing).toEqual([]);
  });
});
