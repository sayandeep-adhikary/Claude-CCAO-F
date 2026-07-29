import type { DomainModule } from "@/lib/types";
import { DOMAINS } from "@/lib/nav";
import { Domain2Content } from "./content";
import { domain2Quiz } from "./quiz";
import { domain2Flashcards } from "./flashcards";
import { domain2Labs } from "./labs";

const meta = DOMAINS.find((d) => d.slug === "output-evaluation-and-validation")!;

export const domain2: DomainModule = {
  meta,
  Content: Domain2Content,
  quiz: domain2Quiz,
  flashcards: domain2Flashcards,
  labs: domain2Labs,
  revisionNotes: [
    "Fluency ≠ truth. Never trust an output just because it reads well.",
    "Hallucination = confident but false/fabricated content (fake citations, stats, quotes, URLs). The most specific claims are the most dangerous.",
    "Confidence (tone or self-rated) is NOT evidence of accuracy.",
    "Fact-check against an independent authoritative source — not by re-asking the model in the same chat.",
    "First-pass quality = accuracy + completeness; then scan for inconsistency and bias.",
    "Human/expert review is required for high-stakes, irreversible, regulated, legal, external, or out-of-expertise outputs → escalate.",
    "Adapt outputs per audience: change tone/depth/format, keep facts identical.",
    "Compare drafts on explicit criteria (accuracy, completeness, audience fit), not length.",
    "Output formats: inline (short answers), artifact (reusable editable docs/code), structured data (tables/JSON for other systems).",
    "Domain 2 is 21% — the largest domain on the exam.",
  ],
};
