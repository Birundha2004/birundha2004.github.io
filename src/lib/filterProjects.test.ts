import { describe, expect, it } from "vitest";
import { projects, certifications, profile, scenarios, architectureNodes } from "../data/content";
import { filterProjects } from "./filterProjects";

describe("filterProjects", () => {
  it("returns everything for All and empty query", () => {
    expect(filterProjects(projects, "All", "")).toHaveLength(projects.length);
  });

  it("filters by category", () => {
    const r = filterProjects(projects, "Automation", "");
    expect(r.map((p) => p.id)).toEqual(["news-automation"]);
  });

  it("searches across tech and text, case-insensitively", () => {
    expect(filterProjects(projects, "All", "N8N").map((p) => p.id)).toContain("news-automation");
    expect(filterProjects(projects, "All", "odoo").map((p) => p.id)).toEqual(["geoattendance"]);
  });

  it("combines category and query, and can return nothing", () => {
    expect(filterProjects(projects, "Mobile", "n8n")).toHaveLength(0);
  });
});

describe("content integrity", () => {
  it("lists the four certifications on the resume", () => {
    expect(certifications).toHaveLength(4);
  });

  it("does not invent repository or demo links for projects", () => {
    for (const p of projects) {
      expect(JSON.stringify(p)).not.toMatch(/https?:\/\//);
    }
  });

  it("gives every demo scenario one line per stage", () => {
    for (const s of scenarios) expect(s.steps).toHaveLength(architectureNodes.length);
  });

  it("uses the planned portfolio URL", () => {
    expect(profile.siteUrl).toBe("https://birundha2004.github.io/");
  });
});
