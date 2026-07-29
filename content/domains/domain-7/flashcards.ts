import type { Flashcard } from "@/lib/types";

export const domain7Flashcards: Flashcard[] = [
  {
    id: "d7-fc-1",
    domain: 7,
    front: "First fix for vague, generic output?",
    back: "Diagnose the under-specified prompt: add context, audience, constraints, and a clear output format.",
  },
  {
    id: "d7-fc-2",
    domain: 7,
    front: "What does 'adjust based on feedback and results' mean?",
    back: "Use observed output quality to iteratively change the prompt, decomposition, model, or workflow — then re-test.",
  },
  {
    id: "d7-fc-3",
    domain: 7,
    front: "Fix for a complex task a single prompt only half-completes?",
    back: "Decompose into ordered, checkable steps (extract → outline → expand → review) and validate each.",
  },
  {
    id: "d7-fc-4",
    domain: 7,
    front: "Fix for good-but-too-slow/expensive high-volume output?",
    back: "Right-size the model: cheaper/faster tier for simple steps, capable tier reserved for hard reasoning.",
  },
  {
    id: "d7-fc-5",
    domain: 7,
    front: "Cause & fix for degraded answers in a long chat?",
    back: "Context bloat/drift. Summarize the key context and restart a focused chat, or persist it in a Project.",
  },
  {
    id: "d7-fc-6",
    domain: 7,
    front: "Most systematic way to improve a prompt?",
    back: "Change one variable at a time and compare outputs to isolate what actually helped.",
  },
  {
    id: "d7-fc-7",
    domain: 7,
    front: "Fix for inconsistent output format?",
    back: "Provide an explicit template/schema, optionally with a few-shot example.",
  },
  {
    id: "d7-fc-8",
    domain: 7,
    front: "Reduce recurring factual errors in a workflow?",
    back: "Ground the step in authoritative sources/knowledge and add a verification checkpoint.",
  },
  {
    id: "d7-fc-9",
    domain: 7,
    front: "How to choose between two prompt versions?",
    back: "A/B test on identical inputs and compare against explicit quality criteria.",
  },
  {
    id: "d7-fc-10",
    domain: 7,
    front: "Durable fix for a recurring rule violation?",
    back: "Strengthen the custom instructions/configuration with an explicit rule and test it.",
  },
  {
    id: "d7-fc-11",
    domain: 7,
    front: "Is optimization one-time or continuous?",
    back: "Continuous — measure results and refine prompts, steps, and tooling over time.",
  },
  {
    id: "d7-fc-12",
    domain: 7,
    front: "Fix for a summary dropping key figures?",
    back: "Instruct it to preserve all figures/dates verbatim, then re-test.",
  },
  {
    id: "d7-fc-13",
    domain: 7,
    front: "Troubleshooting mindset in one line?",
    back: "Diagnose the specific failure mode → make a targeted change → re-test → keep what works.",
  },
  {
    id: "d7-fc-14",
    domain: 7,
    front: "How does Domain 7 connect to other domains?",
    back: "It reuses prompting (D1), verification (D2), model selection & context management (D3), and configuration (D5) as optimization levers.",
  },
  {
    id: "d7-fc-15",
    domain: 7,
    front: "Domain 7 exam weight?",
    back: "Troubleshooting and Optimization = 10% — the smallest domain.",
  },
];
