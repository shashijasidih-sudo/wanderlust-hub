import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { MIGRATED_GUIDES, migratedGuideCrumbs } from "@/data/migratedGuides";
import {
  buildDestinationGuidesDirectory,
  type DirectoryDestination,
} from "@/data/destinationGuidesDirectory";

const app = readFileSync("src/App.tsx", "utf8");
const routes = new Map(
  [...app.matchAll(/<Route\s+path="(\/[^"]*)"\s+element=\{<(\w+)/g)].map((m) => [m[1].endsWith("/") ? m[1] : `${m[1]}/`, m[2]]),
);

const directory = buildDestinationGuidesDirectory();
const flatten = (ds: DirectoryDestination[]): DirectoryDestination[] => ds.flatMap((d) => [d, ...flatten(d.children ?? [])]);
const all = flatten(directory);
const guides = all.flatMap((d) => d.groups.flatMap((g) => g.guides));

describe("guides moved to destination-guide addresses", () => {
  it("serves each of the 20 guides at its new address and forwards the original address to it", () => {
    expect(MIGRATED_GUIDES).toHaveLength(20);
    for (const g of MIGRATED_GUIDES) {
      expect(routes.get(g.to), g.to).toBeTruthy();
      expect(routes.get(g.to), g.to).not.toBe("Navigate");
      expect(app, g.from).toContain(`<Route path="${g.from}" element={<Navigate to="${g.to}" replace />} />`);
    }
  });

  it("gives every moved guide a distinct address and a breadcrumb back to a real hub", () => {
    expect(new Set(MIGRATED_GUIDES.map((g) => g.to)).size).toBe(20);
    for (const g of MIGRATED_GUIDES) {
      const crumbs = migratedGuideCrumbs(g.to);
      expect(crumbs, g.to).toBeTruthy();
      expect(routes.has(crumbs!.guidesLink), crumbs!.guidesLink).toBe(true);
      expect(migratedGuideCrumbs(g.from)).toBeUndefined();
    }
  });
});

describe("/destination-guides/ directory", () => {
  it("lists Thailand, Singapore, Dubai, Japan and the Netherlands, each linking to a live hub", () => {
    expect(directory.map((d) => d.id)).toEqual(["thailand", "singapore", "dubai", "japan", "netherlands"]);
    for (const d of all) expect(routes.get(d.hubLink), d.hubLink).not.toBe("Navigate");
    for (const d of all) expect(routes.has(d.hubLink), d.hubLink).toBe(true);
  });

  it("links only to live guide pages, each listed once, never to a /blog/ address", () => {
    const hrefs = guides.map((g) => g.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    for (const href of hrefs) {
      expect(href.startsWith("/blog/"), href).toBe(false);
      expect(routes.has(href), href).toBe(true);
      expect(routes.get(href), href).not.toBe("Navigate");
    }
  });

  it("includes all 20 moved guides under their own title", () => {
    for (const g of MIGRATED_GUIDES) {
      expect(guides.find((x) => x.href === g.to)?.title, g.to).toBe(g.title);
    }
  });

  it("uses no blog wording in its headings", () => {
    const labels = all.flatMap((d) => [d.name, d.hubLabel, ...d.groups.map((g) => g.label)]);
    expect(labels.filter((l) => /blog/i.test(l))).toEqual([]);
  });
});
