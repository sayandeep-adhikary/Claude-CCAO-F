import { DOMAINS } from "@/lib/nav";

export type SearchDoc = {
  title: string;
  href: string;
  section: string;
  keywords: string;
};

export const SEARCH_INDEX: SearchDoc[] = [
  { title: "Home", href: "/", section: "Start", keywords: "overview dashboard start" },
  { title: "Study Roadmap", href: "/roadmap", section: "Start", keywords: "plan schedule weeks study path" },
  { title: "Exam Overview", href: "/exam-overview", section: "Start", keywords: "cost fee items passing score 720 60 questions 120 minutes policies retake" },
  ...DOMAINS.map((d) => ({
    title: `Domain ${d.number}: ${d.title}`,
    href: `/domains/${d.slug}`,
    section: "Domains",
    keywords: `${d.summary} ${d.objectives.join(" ")} weight ${d.weight}`,
  })),
  { title: "Hands-on Labs", href: "/labs", section: "Practice", keywords: "exercises practical hands on" },
  { title: "Practice Questions", href: "/practice", section: "Practice", keywords: "quiz mcq questions" },
  { title: "Mock Exams", href: "/mock-exams", section: "Practice", keywords: "timed mock full exam" },
  { title: "Flashcards", href: "/flashcards", section: "Practice", keywords: "flashcards revision cards" },
  { title: "Cheat Sheets", href: "/cheatsheets", section: "Reference", keywords: "summary quick facts mnemonics" },
  { title: "Glossary", href: "/glossary", section: "Reference", keywords: "terms definitions vocabulary" },
  { title: "Resources", href: "/resources", section: "Reference", keywords: "links documentation anthropic" },
  { title: "Progress Tracker", href: "/progress", section: "Reference", keywords: "progress completion scores history" },
];

export function searchDocs(query: string): SearchDoc[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const terms = q.split(/\s+/);
  return SEARCH_INDEX.map((doc) => {
    const haystack = `${doc.title} ${doc.section} ${doc.keywords}`.toLowerCase();
    const score = terms.reduce((acc, t) => acc + (haystack.includes(t) ? 1 : 0), 0);
    return { doc, score };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((x) => x.doc);
}
