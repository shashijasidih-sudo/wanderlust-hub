/// <reference types="node" />
// URL migration safeguards: routing rules only, not copy or presentation.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const root = process.cwd();
const read = (path: string) => readFileSync(`${root}/${path}`, "utf8");
const app = read("src/App.tsx");
const apache = read("public/.htaccess");
const sitemap = read("public/sitemap.xml");
const preferredCourse = "/free-business-course/free-digital-marketing-course-for-businesses/";
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);

describe("Approved URL migration safeguards", () => {
  it("includes the holiday planning article only at its requested Bangkok guide URL", () => {
    expect(urls.filter(url => url.includes("international-holiday-packages-itinerary-planning"))).toEqual([
      "https://yellodae.com/thailand/bangkok/destination-guides/international-holiday-packages-itinerary-planning/",
    ]);
  });
  it("includes the Dubai activities booking article only at the requested guide URL", () => {
    expect(urls.filter(url => url.includes("dubai-activities-attraction-tickets-booking-guide"))).toEqual([
      "https://yellodae.com/dubai/destination-guides/dubai-activities-attraction-tickets-booking-guide/",
    ]);
  });
  it("keeps the international transfers article only at its preferred Thailand guide URL", () => {
    expect(urls.filter(url => url.includes("airport-transfers-international-transport"))).toEqual([
      "https://yellodae.com/thailand/destination-guides/airport-transfers-international-transport/",
    ]);
  });
  it("permanently redirects the previous international transfers article URL directly", () => {
    expect(apache).toContain("RedirectMatch 301 ^/blog/airport-transfers-international-transport/?$ https://yellodae.com/thailand/destination-guides/airport-transfers-international-transport/");
  });
  it("keeps only the preferred Digital Marketing course in the sitemap", () => {
    expect(urls.filter(url => url.includes("free-digital-marketing-course-for-businesses"))).toEqual([`https://yellodae.com${preferredCourse}`]);
  });
  it("permanently redirects the alternate course directly to the preferred URL", () => {
    expect(apache).toContain(`RedirectMatch 301 ^/free-digital-marketing-course-for-businesses/?$ https://yellodae.com${preferredCourse}`);
  });
  it("deduplicates sitemap URLs and omits generation-time lastmod", () => {
    expect(new Set(urls).size).toBe(urls.length);
    expect(sitemap).not.toContain("<lastmod>");
  });
  it("preserves the direct Phuket old-to-new permanent redirect", () => {
    expect(apache).toContain("RedirectMatch 301 ^/thailand/phuket/?$ https://yellodae.com/thailand/phuket-activities/");
  });
  it("points existing Singapore pickup redirects directly to the slash URL", () => {
    expect(apache).toContain("RedirectMatch 301 ^/singapore/airport-pickup/?$ https://yellodae.com/singapore-budget-airport-transfers/singapore-airport-pickup/");
  });
  it("keeps issue 7 rental routes unchanged", () => {
    for (const city of ["bangkok", "phuket"]) {
      expect(app).toContain(`path="/thailand/${city}-activities/${city}-hotel-to-hotel-transfer-4-hours/"`);
    }
  });
  it("preserves Japan content by redirecting to its existing guide hub", () => {
    expect(apache).toContain("RedirectMatch 301 ^/japan/?$ https://yellodae.com/japan/destination-guides/");
    expect(app).toContain('path="/japan/destination-guides/"');
  });
});