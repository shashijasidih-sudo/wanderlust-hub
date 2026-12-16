/**
 * Data for the /destination-guides/ directory: every guide page grouped by
 * destination, read from the same lists the destination hubs use so a guide
 * added to a hub appears here automatically.
 */
import { MIGRATED_GUIDES, type MigratedGuideHub } from "./migratedGuides";
import { thailandGuides } from "./thailandGuides";
import { BANGKOK_CATEGORIES, bangkokBlogs } from "./bangkokDestinationGuides";
import { PATTAYA_CATEGORIES, pattayaBlogs } from "./pattayaDestinationGuides";
import { PHUKET_CATEGORIES, phuketBlogs } from "./phuketDestinationGuides";
import { KRABI_CATEGORIES, krabiBlogs } from "./krabiDestinationGuides";
import { KOH_SAMUI_CATEGORIES, kohSamuiBlogs } from "./kohSamuiDestinationGuides";
import { CHIANG_MAI_CATEGORIES, chiangMaiBlogs } from "./chiangMaiDestinationGuides";
import { SINGAPORE_CATEGORIES, singaporeBlogs } from "./singaporeDestinationGuides";
import { JAPAN_CATEGORIES, japanBlogs } from "./japanDestinationGuides";
import { dubaiGuides } from "./dubaiGuides";
import { LEGACY_REDIRECTS } from "./legacyRedirects";

export interface DirectoryGuide { title: string; href: string }
export interface DirectoryGroup { label: string; guides: DirectoryGuide[] }
export interface DirectoryDestination {
  id: string;
  name: string;
  hubLink: string;
  hubLabel: string;
  groups: DirectoryGroup[];
  children?: DirectoryDestination[];
}

type Entry = { title: string; link: string; category?: string; external?: boolean };
type Category = { key: string; short: string };

const withSlash = (path: string) => {
  const [base, hash] = path.split("#");
  return (base.endsWith("/") ? base : `${base}/`) + (hash ? `#${hash}` : "");
};

/**
 * Only pages that are guides in their own right: hub cards that open an
 * activity page, or whose address has been retired to a redirect, are left out.
 */
const isGuidePage = (href: string) =>
  href.startsWith("/") && href.includes("/destination-guides/") && !href.includes("#") && !(href in LEGACY_REDIRECTS);

/** Moved guides are listed once, from the shared map, under their own title and hub. */
const MIGRATED_TO = new Set(MIGRATED_GUIDES.map((g) => g.to));

const migratedFor = (hub: MigratedGuideHub): DirectoryGuide[] =>
  MIGRATED_GUIDES.filter((g) => g.hub === hub).map((g) => ({ title: g.title, href: g.to }));

const ACTIVITY_LABEL = "Activities";

function grouped(entries: Entry[], categories: Category[], seen: Set<string>, extra: DirectoryGuide[] = []): DirectoryGroup[] {
  const groups = categories.map((c) => ({ key: c.key, label: c.short, guides: [] as DirectoryGuide[] }));
  const add = (group: { guides: DirectoryGuide[] }, guide: DirectoryGuide) => {
    if (seen.has(guide.href)) return;
    seen.add(guide.href);
    group.guides.push(guide);
  };
  for (const e of entries) {
    if (e.external) continue;
    const href = withSlash(e.link);
    if (!isGuidePage(href) || MIGRATED_TO.has(href)) continue;
    const group = groups.find((g) => g.key === e.category);
    if (group) add(group, { title: e.title, href });
  }
  if (extra.length) {
    let activity = groups.find((g) => g.key === "activity");
    if (!activity) {
      activity = { key: "activity", label: ACTIVITY_LABEL, guides: [] };
      groups.unshift(activity);
    }
    for (const guide of extra) add(activity, guide);
  }
  return groups.filter((g) => g.guides.length > 0).map(({ label, guides }) => ({ label, guides }));
}

function flat(entries: { title: string; slug: string }[], seen: Set<string>, extra: DirectoryGuide[] = []): DirectoryGuide[] {
  const out: DirectoryGuide[] = [];
  const own = entries.map((e) => ({ title: e.title, href: withSlash(e.slug) })).filter((g) => !MIGRATED_TO.has(g.href));
  for (const guide of [...own, ...extra]) {
    if (!isGuidePage(guide.href) || seen.has(guide.href)) continue;
    seen.add(guide.href);
    out.push(guide);
  }
  return out;
}

export function buildDestinationGuidesDirectory(): DirectoryDestination[] {
  const seen = new Set<string>();

  // Cities first, so a guide that lives under a city is listed with that city.
  const cities: DirectoryDestination[] = [
    { id: "bangkok", name: "Bangkok", hubLink: "/thailand/bangkok/destination-guides/", hubLabel: "All Bangkok guides",
      groups: grouped(bangkokBlogs, BANGKOK_CATEGORIES, seen, migratedFor("bangkok")) },
    { id: "pattaya", name: "Pattaya", hubLink: "/thailand/pattaya/destination-guides/", hubLabel: "All Pattaya guides",
      groups: grouped(pattayaBlogs, PATTAYA_CATEGORIES, seen, migratedFor("pattaya")) },
    { id: "phuket", name: "Phuket", hubLink: "/thailand/phuket/destination-guides/", hubLabel: "All Phuket guides",
      groups: grouped(phuketBlogs, PHUKET_CATEGORIES, seen, migratedFor("phuket")) },
    { id: "krabi", name: "Krabi", hubLink: "/thailand/krabi/destination-guides/", hubLabel: "All Krabi guides",
      groups: grouped(krabiBlogs, KRABI_CATEGORIES, seen) },
    { id: "koh-samui", name: "Koh Samui", hubLink: "/thailand/koh-samui/destination-guides/", hubLabel: "All Koh Samui guides",
      groups: grouped(kohSamuiBlogs, KOH_SAMUI_CATEGORIES, seen) },
    { id: "chiang-mai", name: "Chiang Mai", hubLink: "/thailand/chiang-mai/destination-guides/", hubLabel: "All Chiang Mai guides",
      groups: grouped(chiangMaiBlogs, CHIANG_MAI_CATEGORIES, seen) },
  ];

  const thailandWide = flat(thailandGuides, seen, migratedFor("thailand"));

  return [
    { id: "thailand", name: "Thailand", hubLink: "/thailand/destination-guides/", hubLabel: "Thailand guide hub",
      groups: thailandWide.length ? [{ label: "Thailand-wide guides", guides: thailandWide }] : [],
      children: cities },
    { id: "singapore", name: "Singapore", hubLink: "/singapore/destination-guides/", hubLabel: "Singapore guide hub",
      groups: grouped(singaporeBlogs, SINGAPORE_CATEGORIES, seen, migratedFor("singapore")) },
    { id: "dubai", name: "Dubai", hubLink: "/dubai/destination-guides/", hubLabel: "Dubai guide hub",
      groups: [{ label: "Dubai guides", guides: flat(dubaiGuides, seen) }].filter((g) => g.guides.length > 0) },
    { id: "japan", name: "Japan", hubLink: "/japan/destination-guides/", hubLabel: "Japan guide hub",
      groups: grouped(japanBlogs, JAPAN_CATEGORIES, seen) },
    { id: "netherlands", name: "Netherlands", hubLink: "/netherlands-smart-guides/", hubLabel: "Netherlands Smart Guides", groups: [] },
  ];
}

export const countDirectoryGuides = (destinations: DirectoryDestination[]): number =>
  destinations.reduce(
    (n, d) => n + d.groups.reduce((m, g) => m + g.guides.length, 0) + (d.children ? countDirectoryGuides(d.children) : 0),
    0,
  );
