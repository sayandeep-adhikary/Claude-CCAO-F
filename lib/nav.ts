import type { DomainMeta } from "@/lib/types";

export const DOMAINS: DomainMeta[] = [
  {
    id: "domain-1",
    slug: "prompting-and-task-execution",
    number: 1,
    title: "Prompting and Task Execution",
    weight: 14,
    summary:
      "Craft effective prompts, decompose complex tasks, iterate for quality, and adapt prompting strategy to the task type.",
    readingTime: "35 min",
    objectives: [
      "Create effective prompts for business and technical tasks",
      "Apply task decomposition techniques to structure complex requests",
      "Iterate prompts to improve output quality",
      "Adapt prompting strategies based on task type (analysis, research, drafting, brainstorming)",
    ],
  },
  {
    id: "domain-2",
    slug: "output-evaluation-and-validation",
    number: 2,
    title: "Output Evaluation and Validation",
    weight: 21,
    summary:
      "Evaluate outputs for accuracy and completeness, catch hallucinations and bias, fact-check, and know when human review is required.",
    readingTime: "45 min",
    objectives: [
      "Evaluate Claude-generated outputs for accuracy and completeness",
      "Identify hallucinations, inconsistencies, and biases in responses",
      "Apply fact-checking and validation techniques",
      "Determine when human review or additional verification is required",
      "Edit, adapt, refine, and compare outputs for the intended audience",
      "Organize and curate information and select appropriate output formats (artifacts, inline, structured data)",
    ],
  },
  {
    id: "domain-3",
    slug: "product-and-model-selection",
    number: 3,
    title: "Product and Model Selection",
    weight: 12,
    summary:
      "Choose the right Claude product features and model (Haiku, Sonnet, Opus) by balancing cost, speed, and quality, and manage context limits.",
    readingTime: "30 min",
    objectives: [
      "Select appropriate Claude product features (Projects, research mode, chat, artifacts)",
      "Differentiate between Claude model types (Haiku, Sonnet, Opus)",
      "Align model selection with task requirements (cost, speed, quality)",
      "Understand and manage context limitations and memory considerations",
    ],
  },
  {
    id: "domain-4",
    slug: "workflow-integration-and-solution-design",
    number: 4,
    title: "Workflow Integration and Solution Design",
    weight: 16,
    summary:
      "Analyze requirements, use Claude for research and planning, support solution design, and integrate Claude into existing workflows.",
    readingTime: "38 min",
    objectives: [
      "Apply Claude to analyze requirements and use cases",
      "Leverage Claude for research, planning, and process optimization",
      "Use Claude to support solution design, development, and iteration",
      "Integrate Claude into existing workflows to augment or redesign them",
      "Communicate Claude's value and limitations to stakeholders",
    ],
  },
  {
    id: "domain-5",
    slug: "configuration-and-knowledge-management",
    number: 5,
    title: "Configuration and Knowledge Management",
    weight: 12,
    summary:
      "Configure Projects with instructions and knowledge sources, manage connectors, and maintain configurations over time.",
    readingTime: "32 min",
    objectives: [
      "Configure Claude Projects with instructions and knowledge sources",
      "Manage uploaded knowledge and connectors (e.g., Google Drive, Gmail)",
      "Create effective system-level instructions",
      "Inform, maintain, and update Claude configurations, knowledge sources, and instructions",
    ],
  },
  {
    id: "domain-6",
    slug: "governance-risk-and-responsible-use",
    number: 6,
    title: "Governance, Risk, and Responsible Use",
    weight: 15,
    summary:
      "Identify appropriate use cases, apply data-sensitivity and privacy safeguards, follow AI policies, and reason about ethics.",
    readingTime: "40 min",
    objectives: [
      "Identify appropriate and inappropriate use cases",
      "Apply data sensitivity, regulatory, and privacy considerations",
      "Follow organizational AI policies and governance standards",
      "Understand the ethical implications of AI usage",
    ],
  },
  {
    id: "domain-7",
    slug: "troubleshooting-and-optimization",
    number: 7,
    title: "Troubleshooting and Optimization",
    weight: 10,
    summary:
      "Diagnose and resolve underperforming prompts and poor outputs, adjust based on feedback, and optimize workflows.",
    readingTime: "28 min",
    objectives: [
      "Identify, diagnose, and resolve issues with underperforming prompts or poor outputs",
      "Adjust approach based on feedback and results",
      "Optimize workflows for efficiency and effectiveness",
    ],
  },
];

export type NavItem = {
  title: string;
  href: string;
  items?: NavItem[];
};

export const SITE_NAV: NavItem[] = [
  {
    title: "Get Started",
    href: "#",
    items: [
      { title: "Home", href: "/" },
      { title: "Study Roadmap", href: "/roadmap" },
      { title: "Exam Overview", href: "/exam-overview" },
    ],
  },
  {
    title: "Domains",
    href: "/domains",
    items: DOMAINS.map((d) => ({
      title: `${d.number}. ${d.title}`,
      href: `/domains/${d.slug}`,
    })),
  },
  {
    title: "Practice",
    href: "#",
    items: [
      { title: "Hands-on Labs", href: "/labs" },
      { title: "Practice Questions", href: "/practice" },
      { title: "Mock Exams", href: "/mock-exams" },
      { title: "Flashcards", href: "/flashcards" },
    ],
  },
  {
    title: "Reference",
    href: "#",
    items: [
      { title: "Cheat Sheets", href: "/cheatsheets" },
      { title: "Glossary", href: "/glossary" },
      { title: "Resources", href: "/resources" },
      { title: "Progress Tracker", href: "/progress" },
    ],
  },
];

export const EXAM_FACTS = {
  code: "CCAO-F",
  credential: "Claude Certified Associate – Foundations",
  items: 60,
  timeLimitMinutes: 120,
  passingScore: 720,
  scaleMin: 100,
  scaleMax: 1000,
  feeUSD: 99,
  validityMonths: 12,
};
