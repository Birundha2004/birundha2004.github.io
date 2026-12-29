// Single source of truth for all portfolio content.
// Edit this file to update the site. Keep it in step with public/resume.pdf.

export const profile = {
  name: "Birundha I",
  title: "AI & Business Process Automation",
  email: "birundhabhuvana1312@gmail.com",
  phone: "+971 55 263 1087",
  phoneHref: "tel:+971552631087",
  linkedin: "https://linkedin.com/in/birundha-i",
  github: "https://github.com/Birundha2004",
  location: "Dubai, UAE",
  siteUrl: "https://birundha2004.github.io/",
  resumeFile: "resume.pdf",
  resumeDownloadName: "Birundha_I_AI_Process_Automation_Resume.pdf",
  photoFile: "photo.jpg",
  intro:
    "I'm Birundha, an AI and Data Science graduate who builds practical AI tools and automations for business teams, from gathering requirements to deployment and handover.",
  availability: "Based in Dubai and available immediately for on-site work.",
  targetRoles: [
    "AI Automation",
    "Business Process Automation",
    "AI Agents",
    "Systems Integration",
    "Python",
  ],
};

// Shown one at a time in the hero. Each is covered by the projects or experience below.
export const automated = [
  "sales lead replies",
  "quotation requests",
  "product questions",
  "news drafting",
  "attendance check-ins",
];

// Made-up content for the news project's mini demo.
export const newsSample = {
  headline: "Sample feed: City library extends weekend hours",
  draft:
    "The city library will stay open until 9 pm on weekends from next month. Staff say the change follows requests from students and working families.",
};

export const about = [
  "I'm an AI and Data Science graduate (B.Tech, S.A. Engineering College, Anna University) with hands-on experience gathering requirements from users, designing workflows, and connecting CRM, accounting and messaging systems through APIs.",
  "I have deployed AI assistants for sales and customer enquiries, and I explain solutions in plain business language.",
];

export const softSkills = [
  "Communication",
  "Problem solving",
  "Strategic thinking",
  "Time management",
  "Team collaboration",
  "Adaptability",
];

export const languages = ["English", "Tamil"];

export const skillGroups = [
  { title: "Process Improvement", items: ["Requirement gathering", "Workflow design", "Reducing repeated manual work"] },
  { title: "AI & Automation", items: ["AI agents", "LLMs", "RAG", "Prompt engineering", "Hermes Agent", "OpenRouter", "Ollama", "n8n", "Power Automate"] },
  { title: "Systems Integration", items: ["REST APIs", "Zoho CRM", "Zoho Books", "Odoo ERP", "WhatsApp Business API"] },
  { title: "Programming & Data", items: ["Python", "SQL", "Relational databases", "Flask"] },
  { title: "Delivery & Infrastructure", items: ["Testing", "Deployment", "Documentation & handover", "Docker", "Linux", "Git", "GitHub"] },
  { title: "Reporting", items: ["Excel", "Power BI", "Tableau"] },
];

export const experience = [
  {
    role: "Agentic AI Trainee",
    company: "Sree Karuviyiyal",
    period: "June 2026 – October 2026",
    points: [
      "Worked with business stakeholders to understand requirements and design automation solutions.",
      "Built AI agent workflows for lead processing, lead qualification and personalised email replies.",
      "Integrated WhatsApp Business API and Zoho CRM so enquiries reach the right records.",
      "Connected customer enquiries with Zoho Books to support quotation generation.",
      "Built a knowledge base from company product documents, using RAG to answer questions.",
      "Deployed AI services in Docker containers on Linux, using OpenRouter and Ollama models.",
      "Documented workflows and deployments for support and handover.",
    ],
  },
  {
    role: "Intern",
    company: "Surya Induction Engineering",
    period: "October 2025 – May 2026",
    points: [
      "Built Python automation tools that reduce repeated manual steps.",
      "Developed backend modules for IoT dashboards used to monitor industrial equipment.",
      "Implemented data alerts that flag conditions needing action.",
      "Tested monitoring workflows to find problems and recorded the results.",
    ],
  },
  {
    role: "Research & Consulting Intern",
    company: "Aristoverse Deep Tech",
    period: "June 2025 – August 2025",
    points: [
      "Supported research on AI-based applications and innovation prototypes.",
      "Assisted with testing and technical documentation.",
    ],
  },
];

export const caseStudy = {
  title: "Enterprise AI Agent Platform",
  badge: "Professional case study · Private company system",
  tech: ["Python", "Hermes Agent", "RAG", "Zoho CRM", "Zoho Books", "WhatsApp Business API", "Docker"],
  capabilities: [
    { id: "A", title: "Lead handling", points: ["Lead processing and qualification", "Personalised email replies", "Enquiries matched to CRM records"] },
    { id: "B", title: "Product knowledge", points: ["Knowledge base from product documents", "RAG-based question answering"] },
    { id: "C", title: "Quotation support", points: ["Customer enquiries connected to Zoho Books", "Product and pricing validation", "Staff approval before customer-facing output"] },
    { id: "D", title: "Delivery & handover", points: ["Docker deployment on Linux", "OpenRouter and Ollama models", "Documented workflows and deployments"] },
  ],
};

export type ProjectCategory = "Agentic AI" | "Automation" | "Mobile";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  kind: "Case study" | "Project";
  need: string;
  built: string;
  tech: string[];
}

// Deliberately no repo/demo URLs until real ones exist.
export const projects: Project[] = [
  {
    id: "agent-platform",
    title: "Enterprise AI Agent Platform",
    category: "Agentic AI",
    kind: "Case study",
    need: "Faster handling of sales leads and product questions.",
    built: "An AI assistant that analyses CRM leads, drafts sales emails and answers product questions, connected to WhatsApp Business API and Zoho CRM.",
    tech: ["Hermes Agent", "RAG", "Zoho CRM", "WhatsApp Business API"],
  },
  {
    id: "news-automation",
    title: "AI-Powered News Content Automation",
    category: "Automation",
    kind: "Project",
    need: "Less manual drafting, with a person still in control.",
    built: "An n8n and LLM workflow that turns RSS feeds into publish-ready articles, with a Telegram approval step before anything is published.",
    tech: ["n8n", "LLMs", "RSS", "Telegram"],
  },
  {
    id: "geoattendance",
    title: "GeoAttendance Mobile Application",
    category: "Mobile",
    kind: "Project",
    need: "Accurate attendance records linked to the company ERP.",
    built: "An Android app connected to Odoo ERP through REST APIs, with GPS check-in, employee and leave data, and dashboards.",
    tech: ["Android", "Odoo ERP", "REST APIs", "GPS"],
  },
];

// Illustrative scenarios for the interactive demo. All names and data are made up.
// Each has one line per stage in architectureNodes.
export const scenarios = [
  {
    id: "product",
    label: "Product question",
    message: "Hi, which model suits a small workshop?",
    steps: [
      "A WhatsApp message arrives from a sample customer.",
      "The webhook is verified and one job is created.",
      "The sample CRM record and earlier messages are loaded.",
      "The product assistant takes the task.",
      "It searches the product knowledge base.",
      "The suggested answer is checked against product details.",
      "The reply is sent on WhatsApp.",
    ],
    // First draft, then the version shown after a visitor sends it back.
    drafts: [
      "Hello! For a small workshop, our sample Model A should suit you. Shall I share a quotation?",
      "Hello! Our sample Model A is the compact option, so it suits a small workshop. If you tell me what you'll use it for, I can confirm the fit before we quote.",
    ],
  },
  {
    id: "quote",
    label: "Quotation request",
    message: "Please send a quotation for 2 units.",
    steps: [
      "An email arrives from a sample customer.",
      "The event is registered once, so a repeat delivery is ignored.",
      "The sample customer's CRM record is loaded.",
      "The quotation assistant takes the task.",
      "Item and price are looked up in the accounting tool.",
      "A staff member reviews and approves the draft.",
      "The draft quotation is updated and shared.",
    ],
    drafts: [
      "Hello! Here is your quotation: 2 × sample Model A at 500 each, total 1,000 (sample prices).",
      "Hello! Here is your quotation: 2 × sample Model A at 500 each, total 1,000 (sample prices). Please confirm the delivery address and we'll finalise it.",
    ],
  },
];

export const architectureNodes = [
  {
    id: "enquiry",
    label: "Customer Enquiry",
    short: "Enquiry",
    detail:
      "A customer message or enquiry arrives through email or WhatsApp and becomes the trigger for a workflow.",
  },
  {
    id: "intake",
    label: "Event Intake",
    short: "Intake",
    detail:
      "Incoming events are received through verified webhooks. Each event is registered once so duplicate deliveries do not create duplicate jobs.",
  },
  {
    id: "context",
    label: "Lead Context",
    short: "Context",
    detail:
      "Customer-scoped state and CRM-linked history are gathered so the agent works with the right customer's context only.",
  },
  {
    id: "agent",
    label: "Specialist AI Agent",
    short: "Agent",
    detail:
      "A specialist agent profile handles the task (communication, contact extraction or quotation) with only the tools it is allowed to use.",
  },
  {
    id: "tools",
    label: "CRM / Knowledge / Accounting Tools",
    short: "Tools",
    detail:
      "Scoped tool access to CRM, a product knowledge base and accounting, connected through MCP and API integrations.",
  },
  {
    id: "validation",
    label: "Validation & Approval",
    short: "Approval",
    detail:
      "Identity, product and pricing checks run before output is used, with staff approval for customer-facing or quotation actions.",
  },
  {
    id: "output",
    label: "Email / WhatsApp / Quotation Output",
    short: "Output",
    detail:
      "Approved results leave as email, WhatsApp messages or draft quotation updates. Failures are logged and can be recovered.",
  },
];

export const certifications = [
  { title: "Data Analytics Job Simulation", issuer: "Deloitte (Forage)", date: "February 2025" },
  { title: "SQL and Relational Databases 101", issuer: "IBM Cognitive Class", date: "January 2025" },
  { title: "Data Analysis with Python", issuer: "IBM Cognitive Class", date: "July 2024" },
  { title: "ChatGPT for Excel", issuer: "Great Learning Academy", date: "June 2024" },
];

export const plannedCertifications: { title: string; issuer: string; earned: false }[] = [];

export const education = {
  degree: "B.Tech, Artificial Intelligence and Data Science",
  school: "S.A. Engineering College, Anna University (Autonomous)",
  period: "2022 – 2026",
  cgpa: "8.27",
};
