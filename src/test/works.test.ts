import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { categories, coverOf, featuredSlugs, getWork, workImages, works } from "@/data/works";

describe("works data", () => {
  it("gives every work its own address", () => {
    const slugs = works.map((work) => work.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.length).toBe(39);
  });

  it("has a cover file on disk for every work", () => {
    for (const work of works) {
      expect(workImages(work.slug).length).toBeGreaterThan(0);
      expect(existsSync(`public${coverOf(work).src}`), work.slug).toBe(true);
    }
  });

  it("only features works and categories that exist", () => {
    for (const slug of featuredSlugs) expect(getWork(slug), slug).toBeDefined();
    for (const category of categories) {
      expect(
        works.some((work) => work.category === category.id),
        category.id,
      ).toBe(true);
    }
  });
});
