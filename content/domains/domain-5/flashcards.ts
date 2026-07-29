import type { Flashcard } from "@/lib/types";

export const domain5Flashcards: Flashcard[] = [
  {
    id: "d5-fc-1",
    domain: 5,
    front: "What does configuring a Project achieve?",
    back: "Gives related chats consistent custom instructions and knowledge sources without re-explaining — it does NOT retrain the model.",
  },
  {
    id: "d5-fc-2",
    domain: 5,
    front: "What makes a good system-level instruction?",
    back: "Specific and durable: role, audience, language/tone, hard do/don't rules, and formatting standards — no contradictions.",
  },
  {
    id: "d5-fc-3",
    domain: 5,
    front: "What is a connector?",
    back: "An integration (e.g., Google Drive, Gmail) that gives Claude access to external knowledge sources.",
  },
  {
    id: "d5-fc-4",
    domain: 5,
    front: "What is a knowledge source?",
    back: "Reference material (uploaded files or connected data) that grounds Claude's answers in your content.",
  },
  {
    id: "d5-fc-5",
    domain: 5,
    front: "What do you do when a policy/fact changes?",
    back: "Update the Project's knowledge source and instructions so responses reflect the current source of truth.",
  },
  {
    id: "d5-fc-6",
    domain: 5,
    front: "Adding knowledge sources — does it retrain the model?",
    back: "No. It provides reference content to use; it does not change model weights.",
  },
  {
    id: "d5-fc-7",
    domain: 5,
    front: "What to check before connecting a data source like Gmail?",
    back: "Data sensitivity and access scope — whether it holds regulated/private data and who can see it (ties to Domain 6).",
  },
  {
    id: "d5-fc-8",
    domain: 5,
    front: "How should configurations be treated over time?",
    back: "Periodically reviewed and updated as policies, facts, and needs change — not set-and-forget.",
  },
  {
    id: "d5-fc-9",
    domain: 5,
    front: "Custom instructions vs. per-message prompt?",
    back: "Instructions = durable always-on rules (brand voice, formatting, hard rules). Prompt = one-off requests.",
  },
  {
    id: "d5-fc-10",
    domain: 5,
    front: "Cause of outdated Project answers?",
    back: "Stale knowledge sources. Fix by refreshing/replacing them with current material.",
  },
  {
    id: "d5-fc-11",
    domain: 5,
    front: "How to handle contradictory instructions?",
    back: "Audit and rewrite them to be clear, consistent, and current; remove conflicts and stale rules.",
  },
  {
    id: "d5-fc-12",
    domain: 5,
    front: "What should ground an HR-policy Project?",
    back: "Current, authoritative HR policy documents — not outdated drafts or irrelevant files.",
  },
  {
    id: "d5-fc-13",
    domain: 5,
    front: "Why prefer a Project over pasting context each time?",
    back: "Consistency and efficiency: shared instructions/knowledge persist, reducing re-explaining and drift.",
  },
  {
    id: "d5-fc-14",
    domain: 5,
    front: "What are the four Domain 5 tasks?",
    back: "Configure Projects with instructions & knowledge; manage uploaded knowledge & connectors; write effective system instructions; maintain/update configs over time.",
  },
  {
    id: "d5-fc-15",
    domain: 5,
    front: "Domain 5 exam weight?",
    back: "Configuration and Knowledge Management = 12% of the CCAO-F exam.",
  },
];
