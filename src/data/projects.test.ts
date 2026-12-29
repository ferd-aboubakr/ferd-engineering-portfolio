import { describe, expect, it } from "vitest";
import { projects, skillGroups } from "./projects";

describe("portfolio data", () => {
  it("has unique project slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("gives every project a stack and a summary", () => {
    for (const p of projects) {
      expect(p.stack.length, p.slug).toBeGreaterThan(0);
      expect(p.summary.length, p.slug).toBeGreaterThan(20);
    }
  });

  it("only links to GitHub repositories owned by the author", () => {
    for (const p of projects) {
      if (p.repo) expect(p.repo.startsWith("https://github.com/ferd-aboubakr/"), p.slug).toBe(true);
    }
  });

  it("has at least one featured project and non-empty skill groups", () => {
    expect(projects.some((p) => p.featured)).toBe(true);
    for (const g of skillGroups) expect(g.items.length, g.title).toBeGreaterThan(0);
  });
});
