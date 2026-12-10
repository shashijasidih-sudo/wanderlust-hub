/**
 * The 20 articles that move from /blog/ to their destination-guide address.
 * `from` is the original address, `to` the destination-guide address, `title`
 * the article's own unchanged headline. `hub` decides the breadcrumb trail and
 * the destination the guide is listed under in the /destination-guides/ directory.
 */
export type MigratedGuideHub = "thailand" | "bangkok" | "pattaya" | "phuket" | "singapore";

export interface MigratedGuide {
  from: string;
  to: string;
  title: string;
  hub: MigratedGuideHub;
}

const TH = "/thailand/destination-guides";
const BKK = "/thailand/bangkok/destination-guides/activity";
const PTY = "/thailand/pattaya/destination-guides/activity";
const HKT = "/thailand/phuket/destination-guides/activity";
const SG = "/singapore/destination-guides/activity";

export const MIGRATED_GUIDES: MigratedGuide[] = [
  { from: "/blog/airport-transfer-booking-thailand/", to: `${TH}/airport-transfer-booking-thailand/`, title: "Complete Guide to Airport Transfer Booking in Thailand", hub: "thailand" },
  { from: "/blog/best-thailand-activities/", to: `${TH}/best-thailand-activities/`, title: "Best Thailand Activities 2026: 15 Top Tours to Book Online", hub: "thailand" },
  { from: "/blog/thailand-adventure-activities-2026/", to: `${TH}/thailand-adventure-activities-2026/`, title: "The Ultimate Guide to Adventure Activities in Thailand for an Exciting Summer Trip (2026 Edition)", hub: "thailand" },
  { from: "/blog/thailand-food-experiences/", to: `${TH}/thailand-food-experiences/`, title: "Thailand Food Experiences 2026: Street Food to Rooftop Guide", hub: "thailand" },
  { from: "/blog/thailand-island-combos/", to: `${TH}/thailand-island-combos/`, title: "Complete Guide to Thailand Island Combos — Best Tropical Getaways 2026", hub: "thailand" },
  { from: "/blog/thailand-trip-cost-from-india/", to: `${TH}/thailand-trip-cost-from-india/`, title: "Thailand Trip Cost From India (2026 Guide): Budget vs Mid-Range vs Luxury Travel", hub: "thailand" },
  { from: "/blog/bangkok-activities-guide/", to: `${BKK}/bangkok-activities-guide/`, title: "Bangkok Activities 2026: 15 Best Things to Book Online", hub: "bangkok" },
  { from: "/blog/best-pattaya-activities/", to: `${PTY}/best-pattaya-activities/`, title: "Best Pattaya Activities for First-Time Visitors — 2026 Guide", hub: "pattaya" },
  { from: "/blog/top-phuket-island-tours/", to: `${HKT}/top-phuket-island-tours/`, title: "Top Phuket Island Tours for Indian Travelers — 2026 Guide", hub: "phuket" },
  { from: "/blog/phi-phi-island-tours-thailand/", to: `${HKT}/phi-phi-island-tours-thailand/`, title: "Complete Guide to Phi Phi Island Tours in Thailand", hub: "phuket" },
  { from: "/blog/phuket-city-tour-tiger-kingdom-transfer-guide/", to: `${HKT}/phuket-city-tour-tiger-kingdom-transfer-guide/`, title: "Phuket City Tour with Tiger Kingdom & Transfer: Complete Guide for Indians", hub: "phuket" },
  { from: "/blog/airport-transfer-booking-singapore/", to: `${SG}/airport-transfer-booking-singapore/`, title: "Complete Guide to Airport Transfer Booking in Singapore", hub: "singapore" },
  { from: "/blog/best-singapore-attractions/", to: `${SG}/best-singapore-attractions/`, title: "Best Singapore Attraction Tickets for Indian Travelers 2026", hub: "singapore" },
  { from: "/blog/top-things-singapore/", to: `${SG}/top-things-singapore/`, title: "Top Things to Do in Singapore — Complete 2026 Guide", hub: "singapore" },
  { from: "/blog/sentosa-activities-singapore/", to: `${SG}/sentosa-activities-singapore/`, title: "Complete Guide to Sentosa Activities in Singapore", hub: "singapore" },
  { from: "/blog/singapore-combo-pass/", to: `${SG}/singapore-combo-pass/`, title: "Complete Guide to Singapore Combo Pass — Save Up to 40%", hub: "singapore" },
  { from: "/blog/singapore-food-experiences/", to: `${SG}/singapore-food-experiences/`, title: "Complete Guide to Singapore Food Experiences — Best Culinary Adventures 2026", hub: "singapore" },
  { from: "/blog/singapore-summer-activities/", to: `${SG}/singapore-summer-activities/`, title: "Best Singapore Summer Activities 2026", hub: "singapore" },
  { from: "/blog/night-safari-singapore-guide/", to: `${SG}/night-safari-singapore-booking-guide/`, title: "Singapore Night Safari Booking Guide 2026", hub: "singapore" },
  { from: "/blog/universal-studios-singapore-guide/", to: `${SG}/universal-studios-singapore-ticket-guide/`, title: "Universal Studios Singapore Ticket Guide 2026", hub: "singapore" },
];

interface Crumbs {
  guidesLink: string;
  guidesLabel: string;
  subCategory?: { label: string; link: string };
}

const HUB_CRUMBS: Record<MigratedGuideHub, Crumbs> = {
  thailand: { guidesLink: "/thailand/destination-guides/", guidesLabel: "Thailand Guides" },
  bangkok: {
    guidesLink: "/thailand/bangkok/destination-guides/",
    guidesLabel: "Bangkok Destination Guides",
    subCategory: { label: "Activity Guides", link: "/thailand/bangkok/destination-guides/#activity" },
  },
  pattaya: {
    guidesLink: "/thailand/pattaya/destination-guides/",
    guidesLabel: "Pattaya Destination Guides",
    subCategory: { label: "Activity Guides", link: "/thailand/pattaya/destination-guides/#activity" },
  },
  phuket: {
    guidesLink: "/thailand/phuket/destination-guides/",
    guidesLabel: "Phuket Destination Guides",
    subCategory: { label: "Activity Guides", link: "/thailand/phuket/destination-guides/#activity" },
  },
  singapore: { guidesLink: "/singapore/destination-guides/", guidesLabel: "Singapore Guides" },
};

const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);
const BY_TO = new Map(MIGRATED_GUIDES.map((g) => [g.to, g]));
const BY_FROM = new Map(MIGRATED_GUIDES.map((g) => [g.from, g]));

/** Breadcrumb trail for a guide opened at its destination-guide address; undefined anywhere else. */
export const migratedGuideCrumbs = (pathname: string): Crumbs | undefined => {
  const guide = BY_TO.get(withSlash(pathname));
  return guide ? HUB_CRUMBS[guide.hub] : undefined;
};

/** The moved guide for an original /blog/ address, if it is one of the 20. */
export const migratedGuideFor = (oldPath: string): MigratedGuide | undefined => BY_FROM.get(withSlash(oldPath));
