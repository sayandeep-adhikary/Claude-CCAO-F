import type { DomainModule } from "@/lib/types";
import { DOMAINS } from "@/lib/nav";
import { Domain7Content } from "./content";
import { domain7Quiz } from "./quiz";
import { domain7Flashcards } from "./flashcards";
import { domain7Labs } from "./labs";

const meta = DOMAINS.find((d) => d.slug === "troubleshooting-and-optimization")!;

export const domain7: DomainModule = {
  meta,
  Content: Domain7Content,
  quiz: domain7Quiz,
  flashcards: domain7Flashcards,
  labs: domain7Labs,
  revisionNotes: [
    "Diagnose before you change: match symptom → cause → targeted fix.",
    "Generic output = under-specified prompt → add audience, context, constraints, format.",
    "Incomplete complex task = overloaded step → decompose into validated steps.",
    "Inconsistent format → provide a template/schema (+ few-shot).",
    "Confidently wrong facts → ground in sources + add verification.",
    "Long-chat degradation = context drift → summarize & restart, or persist in a Project.",
    "Too slow/expensive → right-size the model tier per step.",
    "Change ONE variable at a time and measure; A/B test on identical inputs.",
    "Optimization is continuous; make recurring fixes durable in configuration.",
    "Domain 7 is 10% — the smallest domain, and reuses skills from D1, D2, D3, D5.",
  ],
};
