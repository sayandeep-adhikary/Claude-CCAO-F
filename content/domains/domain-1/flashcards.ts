import type { Flashcard } from "@/lib/types";

export const domain1Flashcards: Flashcard[] = [
  {
    id: "d1-fc-1",
    domain: 1,
    front: "What are the core components of a well-structured prompt?",
    back: "Role/persona, task/instruction, context or input data, examples (optional), constraints, and desired output format.",
  },
  {
    id: "d1-fc-2",
    domain: 1,
    front: "Define task decomposition.",
    back: "Breaking a complex request into smaller, ordered sub-tasks (e.g., extract → outline → draft → review) so each is easier to complete and validate.",
  },
  {
    id: "d1-fc-3",
    domain: 1,
    front: "Zero-shot vs. few-shot prompting?",
    back: "Zero-shot = instructions only, no examples. Few-shot = includes one or more example input/output pairs to demonstrate the desired pattern.",
  },
  {
    id: "d1-fc-4",
    domain: 1,
    front: "What is role (persona) prompting?",
    back: "Telling Claude to adopt a specific role (e.g., 'You are a CFO') to prime relevant perspective, tone, and expertise.",
  },
  {
    id: "d1-fc-5",
    domain: 1,
    front: "What is prompt iteration?",
    back: "The cycle of prompt → evaluate output → give targeted feedback → refine, done in the same conversation to preserve context.",
  },
  {
    id: "d1-fc-6",
    domain: 1,
    front: "Best prompting strategy for brainstorming?",
    back: "Divergent: ask for many distinct options with tone/angle variation, then converge by iterating on the strongest ideas.",
  },
  {
    id: "d1-fc-7",
    domain: 1,
    front: "Best prompting strategy for analysis?",
    back: "Name the dimensions to evaluate (cost, risk, timeline...), require justification for each conclusion, and request a structured format.",
  },
  {
    id: "d1-fc-8",
    domain: 1,
    front: "Best prompting strategy for research?",
    back: "Ground the request in provided sources, ask for balanced coverage, and require the model to flag uncertainty and cite where claims come from.",
  },
  {
    id: "d1-fc-9",
    domain: 1,
    front: "Best prompting strategy for drafting?",
    back: "Specify audience, tone, length, and format; provide key points to include; then iterate on the draft with targeted edits.",
  },
  {
    id: "d1-fc-10",
    domain: 1,
    front: "How do you make output format reproducible?",
    back: "Provide an explicit template or schema (table columns, JSON shape, numbered list) rather than describing the format vaguely.",
  },
  {
    id: "d1-fc-11",
    domain: 1,
    front: "What is 'step-by-step' prompting used for?",
    back: "Encouraging sequential reasoning on multi-stage tasks so each step builds on the previous, reducing skipped steps and logical gaps.",
  },
  {
    id: "d1-fc-12",
    domain: 1,
    front: "Why specify the audience in a prompt?",
    back: "Audience drives tone, vocabulary, depth, and format — e.g., a board summary differs sharply from a customer email.",
  },
  {
    id: "d1-fc-13",
    domain: 1,
    front: "What often causes a 'generic' or shallow answer?",
    back: "A vague prompt lacking context, constraints, or a defined goal — Claude fills gaps with generic assumptions.",
  },
  {
    id: "d1-fc-14",
    domain: 1,
    front: "How do you stop a summary from dropping key details?",
    back: "Explicitly instruct which elements to preserve verbatim (figures, dates, names) instead of relying on the model to infer importance.",
  },
  {
    id: "d1-fc-15",
    domain: 1,
    front: "Domain 1 exam weight?",
    back: "Prompting and Task Execution = 14% of the CCAO-F exam.",
  },
];
