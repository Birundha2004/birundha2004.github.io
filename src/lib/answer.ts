import {
  about,
  caseStudy,
  certifications,
  education,
  experience,
  languages,
  profile,
  projects,
  skillGroups,
  softSkills,
} from "../data/content";
import { findEvidence } from "./evidence";

export interface Answer {
  text: string;
  link?: { label: string; href: string };
}

export const suggestedQuestions = [
  "What have you built?",
  "Are you available now?",
  "Have you used Zoho CRM?",
  "What did you study?",
];

const contactLink = { label: "Go to contact", href: "#contact" };
const allSkills = skillGroups.flatMap((g) => g.items);
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function findSkill(q: string): string | undefined {
  // Longest name first, so "GitHub" is not read as "Git".
  return [...allSkills]
    .sort((a, b) => b.length - a.length)
    .find((s) => {
      const name = escape(s.toLowerCase().replace(/s$/, ""));
      return new RegExp(`(^|[^a-z0-9])${name}s?($|[^a-z0-9])`).test(q);
    });
}

function skillAnswer(skill: string): Answer {
  const [first, ...rest] = findEvidence(skill);
  if (!first) {
    return {
      text: `Yes, ${skill} is one of my listed skills. This page has no specific example of it, so please ask me directly.`,
      link: contactLink,
    };
  }
  const others = rest.map((e) => e.title).join("; ");
  return {
    text: `Yes. ${first.title}: ${first.detail}${others ? ` Also in: ${others}.` : ""}`,
    link: { label: `See ${first.kind.toLowerCase()}`, href: first.href },
  };
}

const topics: { test: RegExp; reply: () => Answer }[] = [
  {
    test: /\b(salary|pay|visa|notice period|expected|sponsor\w*|age|married|religion)\b/,
    reply: () => ({ text: "This page doesn't cover that. Please ask me directly.", link: contactLink }),
  },
  {
    test: /\b(contact|email|phone|call|reach|linkedin|github profile|hire)\b/,
    reply: () => ({ text: `Email ${profile.email} or call ${profile.phone}.`, link: contactLink }),
  },
  {
    test: /\b(available|availability|start|join|location|located|based|where|dubai|on-?site|remote)\b/,
    reply: () => ({ text: profile.availability, link: contactLink }),
  },
  {
    test: /\b(resume|cv)\b/,
    reply: () => ({ text: "You can download my resume as a PDF.", link: { label: "Go to resume", href: "#credentials" } }),
  },
  {
    test: /\b(certificat\w*|certified|courses?)\b/,
    reply: () => ({
      text: certifications.map((c) => `${c.title} (${c.issuer}, ${c.date})`).join("; ") + ".",
      link: { label: "See credentials", href: "#credentials" },
    }),
  },
  {
    test: /\b(stud(y|ied)|education|degree|college|university|graduat\w*|cgpa|gpa)\b/,
    reply: () => ({
      text: `${education.degree} at ${education.school}, ${education.period}. CGPA ${education.cgpa}.`,
      link: { label: "See education", href: "#credentials" },
    }),
  },
  {
    test: /\b(languages?|speak|english|tamil)\b/,
    reply: () => ({ text: `I speak ${languages.join(" and ")}.` }),
  },
  {
    test: /\b(attendance|geoattendance|mobile|android)\b/,
    reply: () => projectAnswer("geoattendance"),
  },
  { test: /\b(news|articles?|rss|telegram)\b/, reply: () => projectAnswer("news-automation") },
  {
    test: /\b(case study|platform|quotations?|leads?)\b/,
    reply: () => ({
      text: `${caseStudy.title}: ${projects[0].built} It is a private company system.`,
      link: { label: "Read the case study", href: "#case-study" },
    }),
  },
  {
    test: /\b(projects?|built|build|portfolio|made)\b/,
    reply: () => ({
      text: projects.map((p) => `${p.title}: ${p.need}`).join(" "),
      link: { label: "Explore projects", href: "#projects" },
    }),
  },
  {
    test: /\b(experience|work(ed|ing)?|jobs?|intern\w*|compan(y|ies)|trainee)\b/,
    reply: () => ({
      text: experience.map((e) => `${e.role} at ${e.company} (${e.period})`).join("; ") + ".",
      link: { label: "See experience", href: "#experience" },
    }),
  },
  {
    test: /\b(soft skills?|strengths?|teamwork)\b/,
    reply: () => ({ text: `${softSkills.join(", ")}.` }),
  },
  {
    test: /\b(skills?|tools?|tech|technolog(y|ies)|stack)\b/,
    reply: () => ({
      text: skillGroups.map((g) => `${g.title}: ${g.items.slice(0, 3).join(", ")}`).join(". ") + ".",
      link: { label: "See all skills", href: "#skills" },
    }),
  },
  {
    test: /\b(who|about|yourself|introduce|birundha)\b/,
    reply: () => ({ text: about[0], link: { label: "Read more", href: "#about" } }),
  },
];

function projectAnswer(id: string): Answer {
  const p = projects.find((x) => x.id === id)!;
  return { text: `${p.title}: ${p.built}`, link: { label: "See project", href: `#project-${p.id}` } };
}

/** Answers from the portfolio content only. Says so when the page has no answer. */
export function answerQuestion(question: string): Answer {
  const q = question.toLowerCase().trim();
  const skill = findSkill(q);
  if (skill) return skillAnswer(skill);
  const topic = topics.find((t) => t.test.test(q));
  if (topic) return topic.reply();
  return {
    text: "I couldn't find that on this page. Try asking about my projects, skills, experience or availability, or contact me directly.",
    link: contactLink,
  };
}
