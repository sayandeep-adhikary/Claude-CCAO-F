import type { DomainModule } from "@/lib/types";
import { DOMAINS } from "@/lib/nav";
import { Domain4Content } from "./content";
import { domain4Quiz } from "./quiz";
import { domain4Flashcards } from "./flashcards";
import { domain4Labs } from "./labs";

const meta = DOMAINS.find((d) => d.slug === "workflow-integration-and-solution-design")!;

export const domain4: DomainModule = {
  meta,
  Content: Domain4Content,
  quiz: domain4Quiz,
  flashcards: domain4Flashcards,
  labs: domain4Labs,
  revisionNotes: [
    "Understand the problem before proposing a solution — analyze current steps, roles, and data flows first.",
    "Augment = add Claude to assist existing steps; Redesign = rethink the process end-to-end.",
    "Solution design is iterative: analyze → design → prototype/iterate → validate → integrate → monitor.",
    "Keep human checkpoints where stakes/risk/data sensitivity demand; use phased rollouts.",
    "Communicate value AND limitations honestly, with an oversight model and phased plan.",
    "Target repetitive, high-effort, low-sensitivity steps for the first use cases.",
    "Associate scope = requirements, planning, workflow design. Escalate enterprise integrations, API/agentic builds, and ML training to Architects/Developers.",
    "Domain 4 is 16% — the second-largest domain.",
  ],
};
