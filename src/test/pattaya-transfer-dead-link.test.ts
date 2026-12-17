import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const OLD = "/thailand/pattaya/bangkok-airport-to-pattaya-transfer";
const TARGET = "/thailand/pattaya-transfers/";

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );

describe("retired Pattaya airport transfer address", () => {
  it("is not linked from any page", () => {
    const linking = walk("src")
      .filter((f) => /\.(tsx?|json)$/.test(f) && !f.includes("/test/") && !f.endsWith("App.tsx"))
      .filter((f) => readFileSync(f, "utf8").includes(OLD));
    expect(linking).toEqual([]);
  });

  it("redirects both forms in one hop to the Pattaya transfers page", () => {
    const apache = readFileSync("public/.htaccess", "utf8");
    const netlify = readFileSync("public/_redirects", "utf8");
    const app = readFileSync("src/App.tsx", "utf8");
    expect(apache).toContain(`RedirectMatch 301 ^${OLD}/?$ https://yellodae.com${TARGET}`);
    expect(netlify).toContain(`${OLD} ${TARGET} 301!`);
    expect(netlify).toContain(`${OLD}/ ${TARGET} 301!`);
    expect(app).toContain(`path="${OLD}/" element={<Navigate to="${TARGET}" replace />}`);
    expect(app).toContain(`path="${TARGET}" element={<PattayaTransfers />}`);
    expect(readFileSync("public/sitemap.xml", "utf8")).toContain(`<loc>https://yellodae.com${TARGET}</loc>`);
  });
});
