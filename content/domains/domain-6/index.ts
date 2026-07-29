import type { DomainModule } from "@/lib/types";
import { DOMAINS } from "@/lib/nav";
import { Domain6Content } from "./content";
import { domain6Quiz } from "./quiz";
import { domain6Flashcards } from "./flashcards";
import { domain6Labs } from "./labs";

const meta = DOMAINS.find((d) => d.slug === "governance-risk-and-responsible-use")!;

export const domain6: DomainModule = {
  meta,
  Content: Domain6Content,
  quiz: domain6Quiz,
  flashcards: domain6Flashcards,
  labs: domain6Labs,
  revisionNotes: [
    "Regulated data: classify → minimize → anonymize → confirm policy → then use. (Sample 3 answer = anonymize before uploading.)",
    "'Tell Claude not to retain it' is NOT a valid privacy control.",
    "Uploading regulated data 'because it's internal' still violates policy.",
    "Inappropriate use: unreviewed high-stakes decisions about people, deceptive/manipulative content, mishandling regulated data.",
    "Follow organizational AI policy even for low-risk-seeming tasks; escalate when risk/compliance is uncertain.",
    "Humans remain accountable for AI-assisted decisions; AI is a tool under oversight.",
    "Ethics > accuracy: also check fairness, honesty, bias, and impact; be transparent about AI assistance where appropriate.",
    "Responsible-use pillars: Privacy, Policy, Ethics, Accountability.",
    "Domain 6 is 15% of the exam.",
  ],
};
