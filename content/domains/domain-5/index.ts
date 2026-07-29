import type { DomainModule } from "@/lib/types";
import { DOMAINS } from "@/lib/nav";
import { Domain5Content } from "./content";
import { domain5Quiz } from "./quiz";
import { domain5Flashcards } from "./flashcards";
import { domain5Labs } from "./labs";

const meta = DOMAINS.find((d) => d.slug === "configuration-and-knowledge-management")!;

export const domain5: DomainModule = {
  meta,
  Content: Domain5Content,
  quiz: domain5Quiz,
  flashcards: domain5Flashcards,
  labs: domain5Labs,
  revisionNotes: [
    "Projects bundle durable custom instructions + knowledge sources for consistent, grounded chats.",
    "Configuration ≠ training: adding instructions/knowledge does NOT retrain the model.",
    "Effective instructions are specific, consistent, durable: role, audience, tone, format, hard rules — no contradictions.",
    "Knowledge sources = uploaded files + connectors (Drive, Gmail) that ground answers in your content.",
    "Ground with current, authoritative sources; more documents is not better.",
    "Before connecting a data source, check data sensitivity and access scope (links to Domain 6).",
    "Maintain configs: Review → Update → Verify; refresh knowledge when policies/facts change.",
    "Stale knowledge is the classic cause of outdated answers.",
    "Domain 5 is 12% of the exam.",
  ],
};
