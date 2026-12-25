import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { LEGACY_REDIRECTS } from "@/data/legacyRedirects";

// Decisions approved 17 Dec 2026 for the 76 dead internal addresses.
// REDIRECTED: an exact or equivalent live page exists -> links repointed + one-hop 301.
const REDIRECTED: Record<string, string> = {
  "/thailand/bangkok/suvarnabhumi-airport-bkk-to-bangkok-hotel-transfer/": "/thailand/bangkok-airport-transfers/suvarnabhumi-airport-to-bangkok-hotel-transfer/",
  "/thailand/phuket/destination-guides/comparison/phuket-vs-krabi-for-indians/": "/thailand/krabi/destination-guides/comparison/krabi-vs-phuket-for-indian-travelers/",
  "/thailand/koh-samui/things-to-do/": "/thailand/koh-samui-activities/",
  "/thailand/phuket/phuket-hkt-airport-pickup/": "/thailand/phuket-airport-transfers/phuket-airport-to-phuket-hotel-transfer/",
  "/thailand/phuket/phi-phi-island-speedboat-tour/": "/thailand/phuket-activities/phi-phi-island-premium-speedboat-tour-with-transfer/",
  "/thailand/phuket/phuket-phi-phi-island-tour/": "/thailand/phuket-activities/full-day-phi-phi-island-tour-with-transfer/",
  "/thailand/pattaya/coral-island-tour/": "/thailand/pattaya-activities/coral-island-tour-with-transfer-and-indian-lunch/",
  "/sentosa-4d-2rides/": "/singapore-activities/sentosa-4d-adventureland-tickets/",
  "/singapore/smart-guides": "/singapore/destination-guides/",
  "/thailand/phuket/phuket-city-hourly-rental/": "/thailand/phuket-activities/phuket-hotel-to-hotel-transfer-4-hours/",
  "/singapore/airport-transfers/": "/singapore-budget-airport-transfers/",
  "/thailand/phuket/destination-guides/indian-audience/phuket-visa-for-indians/": "/thailand/bangkok/destination-guides/indian-audience/thailand-visa-for-indians/",
  "/thailand/phuket/phi-phi-island-big-boat-tour/": "/thailand/phuket-activities/phi-phi-island-big-boat-tour-with-transfer/",
  "/thailand/phuket/phuket-hkt-airport-dropoff/": "/thailand/phuket-airport-transfers/phuket-hotel-to-phuket-airport-transfer/",
  "/thailand/phuket/phi-phi-island-tour-by-speedboat-with-transfer/": "/thailand/phuket-activities/phi-phi-island-premium-speedboat-tour-with-transfer/",
  "/thailand/pattaya/coral-island-pattaya-tour/": "/thailand/pattaya-activities/coral-island-tour-with-transfer-and-indian-lunch/",
  "/thailand/krabi/hong-island-tour-by-speedboat-with-transfer/": "/thailand/krabi-activities/hong-island-tour-speedboat-with-transfer/",
  "/thailand/phuket/dolphin-show/": "/thailand/phuket-activities/dolphin-show-phuket-with-transfer/",
  "/thailand/pattaya/coral-island-pattaya/": "/thailand/pattaya-activities/coral-island-tour-with-transfer-and-indian-lunch/",
  "/thailand/phuket/james-bond-island-tour-with-transfer/": "/thailand/phuket-activities/james-bond-island-speed-boat-tour-with-transfer/",
  "/thailand/bangkok/safari-world-bangkok-with-transfer/": "/thailand/bangkok-activities/safari-world/",
  "/thailand/bangkok/safari-world-marine-park/": "/thailand/bangkok-activities/safari-world/",
  "/thailand/krabi/krabi-four-island-tour-with-transfer/": "/thailand/krabi-activities/4-island-tour-speedboat-with-transfer/",
  "/thailand/krabi/hong-island-tour-with-transfer/": "/thailand/krabi-activities/hong-island-tour-speedboat-with-transfer/",
  "/thailand/krabi/krabi-jungle-tour-with-transfer/": "/thailand/krabi-activities/full-day-emerald-pool-hot-springs-tiger-temple-tour-with-transfer/",
  "/dubai/things-to-do/": "/dubai-activities/",
  "/dubai/burj-khalifa-at-the-top-prime-hours/": "/dubai-activities/burj-khalifa-prime/",
  "/dubai/dubai-marina-dhow-cruise/": "/dubai-activities/dhow-cruise-marina-upper-deck/",
  "/dubai/atlantis-aquaventure-waterpark/": "/dubai-activities/atlantis-aquaventure/",
  "/thailand/pattaya/nong-nooch-tropical-garden-tour/": "/thailand/pattaya-activities/nong-nooch-tropical-garden-tickets/",
  "/thailand/pattaya/alcazar-cabaret-show-pattaya/": "/thailand/pattaya-activities/alcazar-cabaret-show-with-transfer/",
  "/thailand/phuket/james-bond-island-with-sea-canoe-tour-with-transfer/": "/thailand/phuket-activities/james-bond-island-sea-canoe-tour-with-transfer/",
  "/thailand/phuket/phuket-city-night-market-tour-with-transfer/": "/thailand/phuket-activities/phuket-night-market-tour-with-transfer/",
  "/thailand/krabi/4-islands-tour-by-speedboat-with-transfer/": "/thailand/krabi-activities/4-island-tour-speedboat-with-transfer/",
  "/thailand/krabi/hong-islands-tour-by-speedboat-with-transfer/": "/thailand/krabi-activities/hong-island-tour-speedboat-with-transfer/",
  "/thailand/phuket/phuket-phi-phi-speedboat/": "/thailand/phuket-activities/phi-phi-island-premium-speedboat-tour-with-transfer/",
  "/thailand/phuket/simon-cabaret-show/": "/thailand/phuket-activities/simon-cabaret-show-with-transfer/",
  "/thailand/bangkok/grand-palace-emerald-buddha-tour/": "/thailand/bangkok-activities/grand-palace-wat-phra-kaew-tour/",
  "/thailand/bangkok/king-power-mahanakhon-skywalk-tickets/": "/thailand/bangkok-activities/mahanakhon-skywalk-tickets/",
  "/thailand/pattaya/floating-market/": "/thailand/pattaya-activities/pattaya-floating-market-tour/",
  "/thailand/bangkok/safari-world-to-suvarnabhumi-airport-transfer/": "/thailand/bangkok-airport-transfers/bangkok-hotel-safari-world-to-suvarnabhumi-airport-transfer/",
  "/thailand/bangkok/sea-life-bangkok-madame-tussauds/": "/thailand/bangkok-activities/sea-life-madame-tussauds-tickets/",
  "/thailand/bangkok/destination-guides/indian-audience/bangkok-indian-food/": "/thailand/bangkok/destination-guides/indian-audience/best-indian-restaurants-bangkok/",
  "/thailand/bangkok/three-temples-tour-with-transfer/": "/thailand/bangkok-activities/three-temples-bangkok-city-tour-with-transfer/"
};
// NOT_REDIRECTED: no equivalent page -> links removed or pointed at a related page, address answers 404.
const NOT_REDIRECTED: string[] = [
  "/thailand/phuket/destination-guides/comparison/phi-phi-speedboat-vs-big-boat/",
  "/thailand/phuket/destination-guides/comparison/phuket-private-vs-group-tour/",
  "/thailand/phuket/destination-guides/comparison/phuket-luxury-vs-budget-travel/",
  "/thailand/phuket/destination-guides/indian-audience/phuket-budget-trip-50000/",
  "/thailand/phuket/destination-guides/comparison/james-bond-island-vs-phi-phi-island/",
  "/thailand/phuket/destination-guides/indian-audience/phuket-trip-from-india/",
  "/thailand/phuket/destination-guides/indian-audience/indian-food-in-phuket/",
  "/thailand/phuket/destination-guides/comparison/phuket-city-tour-vs-island-tour/",
  "/thailand/phuket/destination-guides/comparison/shared-vs-private-airport-transfer-phuket/",
  "/thailand/phuket/destination-guides/indian-audience/best-phuket-tour-packages-for-indians/",
  "/thailand/phuket/destination-guides/indian-audience/phuket-safety-for-indians/",
  "/thailand/phuket/phuket-fanta-sea-show/",
  "/thailand/phuket/destination-guides/comparison/phuket-dolphin-show-vs-safari-world-bangkok/",
  "/thailand/phuket/destination-guides/indian-audience/phi-phi-tour-for-indians/",
  "/thailand/phuket/coral-island-tour-with-transfer/",
  "/thailand/pattaya/sanctuary-of-truth/",
  "/thailand/chiang-mai/chiang-mai-town-to-airport-mini-van/",
  "/thailand/chiang-mai/chiang-mai-town-to-airport-sedan/",
  "/thailand/chiang-mai/chiang-mai-airport-to-town-mini-van/",
  "/thailand/chiang-mai/chiang-mai-airport-to-town-sedan/",
  "/thailand/phuket/phuket-fantasea-show-with-transfer/",
  "/thailand/pattaya/water-sports/",
  "/thailand/phuket/phuket-sunset-cruise/",
  "/thailand/pattaya/ramayana-water-park/",
  "/thailand/pattaya/underwater-world/",
  "/thailand/phuket/phuket-city-tour/",
  "/thailand/pattaya/tiffany-show/",
  "/dubai/desert-safari-bbq-dinner/",
  "/thailand/phuket/khai-island-tour-with-transfer/",
  "/thailand/bangkok/chaophraya-princess-cruise-to-suvarnabhumi-airport-transfer/"
];

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
const sources = walk("src")
  .filter((f) => /\.(tsx?|json)$/.test(f) && !f.includes("/test/") && !f.endsWith("legacyRedirects.ts"))
  .map((f) => [f, readFileSync(f, "utf8")] as const);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const linksTo = (address: string) => {
  const re = new RegExp(`${escape(address.replace(/\/$/, ""))}/?(?=["'\`)#?\\s<\\\\]|$)`, "m");
  // A draft article naming its own address for its related-links lookup is not a link.
  return sources.filter(([, text]) => text.split("\n").some((l) => re.test(l) && !l.includes("getPhuketInternalLinks("))).map(([f]) => f);
};

const htaccess = readFileSync("public/.htaccess", "utf8");
const sitemap = readFileSync("public/sitemap.xml", "utf8");
const serverRules = htaccess
  .split("\n")
  .map((l) => l.trim().match(/^RedirectMatch 301 (\S+) (\S+)$/))
  .filter((m): m is RegExpMatchArray => !!m)
  .map((m) => ({ re: new RegExp(m[1]), to: m[2] }));
const serverTarget = (path: string) => serverRules.find((r) => r.re.test(path))?.to;

describe("internal-link clean-up", () => {
  it("leaves no link to any of the dead addresses", () => {
    const still = [...Object.keys(REDIRECTED), ...NOT_REDIRECTED].flatMap((a) => linksTo(a).map((f) => `${a} in ${f}`));
    expect(still).toEqual([]);
  });

  it("301s each replaced address, with and without the trailing slash, straight to a live sitemap page", () => {
    for (const [from, to] of Object.entries(REDIRECTED)) {
      const bare = from.replace(/\/$/, "");
      expect(serverTarget(bare), bare).toBe(`https://yellodae.com${to}`);
      expect(serverTarget(`${bare}/`), from).toBe(`https://yellodae.com${to}`);
      expect(sitemap, to).toContain(`<loc>https://yellodae.com${to}</loc>`);
      expect(serverTarget(to), `${to} must not redirect again`).toBeUndefined();
      expect(LEGACY_REDIRECTS[`${bare}/`], from).toBe(to);
    }
  });

  it("never redirects an address that has no equivalent page", () => {
    for (const address of NOT_REDIRECTED) {
      expect(serverTarget(address), address).toBeUndefined();
      expect(LEGACY_REDIRECTS[address], address).toBeUndefined();
      expect(sitemap).not.toContain(`<loc>https://yellodae.com${address}</loc>`);
    }
  });

  it("retires the Netherlands destination with 410 Gone and no redirect", () => {
    expect(htaccess).toContain("RewriteRule ^netherlands(-smart-guides)?/?$ - [G,L]");
    expect(existsSync("src/pages/NetherlandsSmartGuides.tsx")).toBe(false);
    expect(readFileSync("src/App.tsx", "utf8")).not.toMatch(/netherlands/i);
    expect(sitemap).not.toMatch(/netherlands/i);
    expect(sources.filter(([, text]) => /\/netherlands/i.test(text)).map(([f]) => f)).toEqual([]);
  });

  it("shows the Chiang Mai transfers without a booking link or Book Now button", () => {
    for (const file of ["src/pages/ChiangMaiTransfers.tsx", "src/pages/ChiangMai.tsx"]) {
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(/chiang-mai-(town-to-airport|airport-to-town)/);
    }
    expect(readFileSync("src/pages/ChiangMaiTransfers.tsx", "utf8")).not.toContain("Book Now");
  });
});
