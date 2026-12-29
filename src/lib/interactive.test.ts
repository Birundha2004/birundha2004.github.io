import { describe, expect, it } from "vitest";
import { profile, scenarios, skillGroups } from "../data/content";
import { clampPoint, isOnSite } from "./geofence";
import { answerQuestion, suggestedQuestions } from "./answer";
import { findEvidence } from "./evidence";
import { APPROVAL, AGENT, OUTPUT, initialWorkflow, workflowReducer, type WorkflowState } from "./workflow";

const titles = (s: string) => findEvidence(s).map((e) => e.title);

describe("findEvidence", () => {
  it("links a skill to the work that mentions it", () => {
    expect(titles("Odoo ERP")).toEqual(["GeoAttendance Mobile Application"]);
    expect(titles("Docker")).toEqual(["Agentic AI Trainee, Sree Karuviyiyal"]);
    expect(titles("SQL")).toEqual(["SQL and Relational Databases 101"]);
  });
  it("does not invent a link", () => {
    for (const s of ["Tableau", "Power BI", "Flask", "Git"]) expect(findEvidence(s)).toEqual([]);
  });
});

describe("answerQuestion", () => {
  it("answers every suggested question", () => {
    for (const q of suggestedQuestions) expect(answerQuestion(q).text).not.toMatch(/couldn't find/);
  });
  it("answers skill, availability and contact questions from content", () => {
    expect(answerQuestion("have you used zoho crm?").text).toMatch(/Zoho CRM/);
    expect(answerQuestion("Can you start now?").text).toBe(profile.availability);
    expect(answerQuestion("what is your email").text).toContain(profile.email);
    expect(answerQuestion("do you know GitHub").text).toContain("GitHub");
  });
  it("admits when the page has no answer", () => {
    expect(answerQuestion("do you know Kubernetes?").text).toMatch(/couldn't find/);
    expect(answerQuestion("what salary do you expect").text).toMatch(/doesn't cover/);
  });
  it("handles every listed skill", () => {
    for (const s of skillGroups.flatMap((g) => g.items)) expect(answerQuestion(`Do you know ${s}?`).text).toMatch(/^Yes/);
  });
});

describe("attendance demo", () => {
  it("only accepts points inside the workplace", () => {
    expect(isOnSite({ x: 50, y: 50 })).toBe(true);
    expect(isOnSite({ x: 14, y: 80 })).toBe(false);
    expect(clampPoint({ x: -20, y: 200 })).toEqual({ x: 4, y: 96 });
  });
});

describe("workflow", () => {
  const run = (s: WorkflowState, n: number) => {
    for (let i = 0; i < n; i++) s = workflowReducer(s, { type: "tick" });
    return s;
  };
  it("waits for approval, and sends nothing without it", () => {
    expect(run(workflowReducer(initialWorkflow, { type: "start" }), 50).stage).toBe(APPROVAL);
  });
  it("finishes on approve and goes back to the agent on reject", () => {
    const waiting = run(workflowReducer(initialWorkflow, { type: "start" }), 50);
    expect(workflowReducer(waiting, { type: "approve" }).stage).toBe(OUTPUT);
    const back = workflowReducer(waiting, { type: "reject" });
    expect(back).toMatchObject({ stage: AGENT, running: true, revisions: 1 });
    expect(run(back, 50).stage).toBe(APPROVAL);
  });
  it("has two sample drafts per scenario", () => {
    for (const s of scenarios) expect(s.drafts).toHaveLength(2);
  });
});
