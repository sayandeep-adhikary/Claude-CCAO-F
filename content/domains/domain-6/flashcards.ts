import type { Flashcard } from "@/lib/types";

export const domain6Flashcards: Flashcard[] = [
  {
    id: "d6-fc-1",
    domain: 6,
    front: "How do you handle regulated personal data you need to analyze?",
    back: "Classify it, then remove/anonymize identifiers (data minimization) and confirm policy allows it before analysis.",
  },
  {
    id: "d6-fc-2",
    domain: 6,
    front: "Is 'tell Claude not to retain the data' a valid privacy control?",
    back: "No. It does not satisfy a policy control. Anonymize/remove identifiers or don't upload regulated data.",
  },
  {
    id: "d6-fc-3",
    domain: 6,
    front: "What is data-sensitivity classification?",
    back: "Labeling data (e.g., public / internal / regulated) so each class gets the correct handling before AI use.",
  },
  {
    id: "d6-fc-4",
    domain: 6,
    front: "Example of an inappropriate use case?",
    back: "Letting AI make a final, unreviewed high-stakes decision about a person (hiring, medical, legal) or using AI to deceive/manipulate.",
  },
  {
    id: "d6-fc-5",
    domain: 6,
    front: "Why follow organizational AI policy even for low-risk tasks?",
    back: "Policies encode legal, privacy, and risk requirements individuals may not fully see; following them protects you and the org.",
  },
  {
    id: "d6-fc-6",
    domain: 6,
    front: "What does human accountability mean with AI?",
    back: "Humans remain responsible for decisions and outputs; AI assists under oversight and does not absorb responsibility.",
  },
  {
    id: "d6-fc-7",
    domain: 6,
    front: "Responsible transparency about AI use?",
    back: "Disclose AI assistance where appropriate per policy/context and keep humans accountable — don't misrepresent AI output as fully human.",
  },
  {
    id: "d6-fc-8",
    domain: 6,
    front: "What to do about biased or stereotyping output?",
    back: "Identify and correct it; consider ethical impact before using — accuracy alone isn't enough.",
  },
  {
    id: "d6-fc-9",
    domain: 6,
    front: "Compliant sequence for regulated data?",
    back: "Classify → minimize/anonymize → confirm policy allows → then analyze.",
  },
  {
    id: "d6-fc-10",
    domain: 6,
    front: "When should you escalate a governance concern?",
    back: "When legal, privacy, or safety risk exceeds your authority or competence, or compliance is uncertain.",
  },
  {
    id: "d6-fc-11",
    domain: 6,
    front: "What is data minimization?",
    back: "Using only the data actually needed for the task — e.g., keep trend fields, drop names/card numbers.",
  },
  {
    id: "d6-fc-12",
    domain: 6,
    front: "Response to a request to build deceptive content?",
    back: "Decline — it's an inappropriate, unethical use case — and raise it per policy.",
  },
  {
    id: "d6-fc-13",
    domain: 6,
    front: "Appropriate vs. inappropriate use — the core question?",
    back: "Does it respect privacy, honesty, fairness, policy, and human accountability? If not, it's inappropriate.",
  },
  {
    id: "d6-fc-14",
    domain: 6,
    front: "The official Sample 3 lesson?",
    back: "Anonymize regulated identifiers before uploading (B). Uploading as-is violates policy; 'don't retain' isn't a control; abandoning the task is unnecessary.",
  },
  {
    id: "d6-fc-15",
    domain: 6,
    front: "Domain 6 exam weight?",
    back: "Governance, Risk, and Responsible Use = 15% of the CCAO-F exam.",
  },
];
