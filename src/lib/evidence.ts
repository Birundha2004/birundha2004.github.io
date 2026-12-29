import { certifications, experience, projects } from "../data/content";

export interface Evidence {
  kind: "Project" | "Experience" | "Certification";
  title: string;
  detail: string;
  href: string;
}

// Skills whose wording differs from the text that shows them in use.
// Values are regular expression sources, matched from the start of a word.
const aliases: Record<string, string[]> = {
  "Requirement gathering": ["requirements"],
  "Workflow design": ["design automation", "agent workflows", "LLM workflow"],
  "Reducing repeated manual work": ["repeated manual", "less manual"],
  "AI agents": ["AI agent", "AI assistant"],
  LLMs: ["LLM"],
  "REST APIs": ["REST API"],
  Testing: ["testing", "tested"],
  Deployment: ["deployed", "deployments"],
  "Documentation & handover": ["documented", "documentation", "handover"],
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function matcher(skill: string): RegExp {
  const terms = aliases[skill] ?? [`${escape(skill)}\\b`];
  return new RegExp(`\\b(?:${terms.join("|")})`, "i");
}

export const experienceId = (i: number) => `experience-${i + 1}`;
export const projectId = (id: string) => `project-${id}`;

/** Finds where a skill appears in the portfolio's own content. Never infers a link. */
export function findEvidence(skill: string): Evidence[] {
  const re = matcher(skill);
  const found: Evidence[] = [];
  for (const p of projects) {
    if (re.test([p.title, p.need, p.built, ...p.tech].join(" | "))) {
      found.push({ kind: "Project", title: p.title, detail: p.built, href: `#${projectId(p.id)}` });
    }
  }
  experience.forEach((e, i) => {
    const point = e.points.find((x) => re.test(x));
    if (point) {
      found.push({
        kind: "Experience",
        title: `${e.role}, ${e.company}`,
        detail: point,
        href: `#${experienceId(i)}`,
      });
    }
  });
  for (const c of certifications) {
    if (re.test(c.title)) {
      found.push({ kind: "Certification", title: c.title, detail: `${c.issuer}, ${c.date}`, href: "#credentials" });
    }
  }
  return found;
}
