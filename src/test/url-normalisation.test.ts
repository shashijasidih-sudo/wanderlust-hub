import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const apache = readFileSync("public/.htaccess", "utf8");
const sitemap = readFileSync("public/sitemap.xml", "utf8");
const live = new Set([...sitemap.matchAll(/<loc>https:\/\/yellodae\.com([^<]+)<\/loc>/g)].map(m => m[1]));

const rules = apache
  .split("\n")
  .map(line => /^RedirectMatch 301 (\S+) (\S+)$/.exec(line))
  .filter((m): m is RegExpExecArray => !!m)
  .map(m => ({ source: new RegExp(m[1]), target: m[2] }));

describe("one-hop permanent redirects", () => {
  it("sends every old address to an absolute https, non-www, trailing-slash URL", () => {
    expect(rules.length).toBeGreaterThan(600);
    for (const { target } of rules) {
      if (target.includes("$1") && !target.endsWith("/")) continue; // legacy city prefix pass-through
      expect(target).toMatch(/^https:\/\/yellodae\.com\/.*\/$/);
    }
  });

  it("never points a redirect at an address that redirects again", () => {
    for (const { target } of rules) {
      if (target.includes("$1")) continue;
      const path = target.replace("https://yellodae.com", "");
      expect(rules.some(r => r.source.test(path)), path).toBe(false);
      expect(live.has(path), path).toBe(true);
    }
  });

  it("never redirects a page listed in the sitemap", () => {
    for (const path of live) expect(rules.some(r => r.source.test(path)), path).toBe(false);
  });

  it("reaches moved city pages from the oldest city prefix in one hop", () => {
    expect(apache).toContain("RedirectMatch 301 ^/phuket/?$ https://yellodae.com/thailand/phuket-activities/");
    expect(apache.indexOf("^/phuket/?$ ")).toBeLessThan(apache.indexOf("^/phuket(/.*)?$ "));
  });
});

describe("homepage search markup", () => {
  it("does not advertise a search page that does not exist", () => {
    for (const file of ["index.html", "src/pages/Index.tsx"]) {
      expect(readFileSync(file, "utf8")).not.toMatch(/SearchAction|search_term_string/);
    }
  });
});

describe("www page address without a trailing slash", () => {
  const slashRule = apache.indexOf("RewriteRule ^ https://yellodae.com%{REQUEST_URI}/ [R=301,L]");
  const hostRule = apache.indexOf("RewriteRule ^ https://yellodae.com%{REQUEST_URI} [R=301,L]");

  it("removes www and adds the slash in one redirect, for real page folders only", () => {
    expect(slashRule).toBeGreaterThan(-1);
    const conditions = apache.slice(apache.lastIndexOf("\n\n", slashRule), slashRule);
    expect(conditions).toContain("RewriteCond %{HTTP_HOST} ^www\\.yellodae\\.com$ [NC,OR]");
    expect(conditions).toContain("RewriteCond %{REQUEST_URI} !/$");
    expect(conditions).toContain("RewriteCond %{REQUEST_FILENAME} -d");
  });

  it("runs before the general www rule and after the address clean-up rules", () => {
    expect(slashRule).toBeLessThan(hostRule);
    expect(slashRule).toBeGreaterThan(apache.indexOf("RewriteCond %{ENV:YLD} =1"));
  });
});
