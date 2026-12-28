import { describe, expect, it } from "vitest";
import { preferredInternalLink } from "@/lib/preferredInternalLink";

describe("approved preferred internal links", () => {
  it("opens the exact final transfer page", () => {
    expect(preferredInternalLink("/dubai/airport-pickup-zone1")).toBe("/dubai-budget-airport-transfers/airport-pickup-zone1/");
  });
  it("adds the page slash before the existing section fragment", () => {
    expect(preferredInternalLink("/thailand/bangkok/destination-guides#activity")).toBe("/thailand/bangkok/destination-guides/#activity");
  });
  it("retains absolute-link form", () => {
    expect(preferredInternalLink("https://yellodae.com/singapore/destination-guides")).toBe("https://yellodae.com/singapore/destination-guides/");
  });
  it("keeps both protected Dubai safari URLs unchanged", () => {
    for (const url of ["/dubai-activities/desert-safari/", "/dubai/desert-safari/"]) expect(preferredInternalLink(url)).toBe(url);
  });
  it("keeps all three protected account URLs unchanged", () => {
    for (const url of ["/user-profile/", "/my-bookings/", "/user-bookings/"]) expect(preferredInternalLink(url)).toBe(url);
  });
  it("does not rewrite unrelated destinations, files, external URLs or query variants", () => {
    for (const url of ["/about-us/", "/assets/image.jpg", "https://example.com/guide", "/singapore/destination-guides?preview=1"]) expect(preferredInternalLink(url)).toBe(url);
  });
});
