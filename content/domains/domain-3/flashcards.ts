import type { Flashcard } from "@/lib/types";

export const domain3Flashcards: Flashcard[] = [
  {
    id: "d3-fc-1",
    domain: 3,
    front: "Name the three Claude model tiers and their positioning.",
    back: "Haiku = fast, low-cost (simple, high-volume). Sonnet = balanced (everyday work). Opus = most capable (complex reasoning, higher cost/latency).",
  },
  {
    id: "d3-fc-2",
    domain: 3,
    front: "Golden rule of model selection?",
    back: "Match the model to the task. Don't default to the most capable model for everything — it wastes cost and latency.",
  },
  {
    id: "d3-fc-3",
    domain: 3,
    front: "Best tier for high-volume, low-complexity work?",
    back: "Haiku — the fastest, lowest-cost tier (e.g., classifying many short tickets, short reply drafts).",
  },
  {
    id: "d3-fc-4",
    domain: 3,
    front: "Best tier for the hardest, low-volume reasoning?",
    back: "Opus — highest quality reasoning, justified when quality matters most and volume is low.",
  },
  {
    id: "d3-fc-5",
    domain: 3,
    front: "What is a Project?",
    back: "A feature that groups related chats with shared custom instructions and knowledge sources for consistent, recurring work.",
  },
  {
    id: "d3-fc-6",
    domain: 3,
    front: "When to use an artifact?",
    back: "For substantial, reusable, editable content (documents, code, tables) that lives separately from the chat.",
  },
  {
    id: "d3-fc-7",
    domain: 3,
    front: "When to use research mode / deeper research?",
    back: "For broad, open-ended questions that require gathering and synthesizing information from many sources.",
  },
  {
    id: "d3-fc-8",
    domain: 3,
    front: "What is the context window?",
    back: "The maximum amount of text (tokens) the model can consider at once within a single conversation.",
  },
  {
    id: "d3-fc-9",
    domain: 3,
    front: "What is a token?",
    back: "A chunk of text (roughly a word-piece) that models read and generate; usage and context limits are measured in tokens.",
  },
  {
    id: "d3-fc-10",
    domain: 3,
    front: "Signs you've hit context/memory limits?",
    back: "The model 'forgets' earlier details, drops constraints, or drifts in a very long conversation.",
  },
  {
    id: "d3-fc-11",
    domain: 3,
    front: "Three ways to manage context limits?",
    back: "Restart with a fresh focused chat, summarize the key context, or persist important facts (e.g., in a Project's instructions/knowledge).",
  },
  {
    id: "d3-fc-12",
    domain: 3,
    front: "Tiered routing strategy for a mixed workflow?",
    back: "Send trivial/high-volume steps to a cheaper/faster tier and hard reasoning steps to a more capable tier.",
  },
  {
    id: "d3-fc-13",
    domain: 3,
    front: "Inline vs. artifact vs. structured data — quick rule?",
    back: "Inline = short answers; artifact = reusable editable docs/code; structured data = output another system will consume.",
  },
  {
    id: "d3-fc-14",
    domain: 3,
    front: "Why not always pick the top model?",
    back: "It maximizes quality but wastes cost and latency budget on tasks that don't need deep reasoning.",
  },
  {
    id: "d3-fc-15",
    domain: 3,
    front: "Domain 3 exam weight?",
    back: "Product and Model Selection = 12% of the CCAO-F exam.",
  },
];
