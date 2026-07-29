import type { Lab } from "@/lib/types";

export const domain1Labs: Lab[] = [
  {
    id: "d1-lab-1",
    title: "Turn a vague prompt into a structured prompt",
    objective:
      "Practice converting a one-line request into a complete prompt with role, task, context, constraints, and output format.",
    difficulty: "Beginner",
    estimatedTime: "15 min",
    prerequisites: ["Access to Claude (chat)", "A sample business task in mind"],
    steps: [
      "Start with a deliberately vague prompt, e.g., 'Write a project update.' Send it and note how generic the output is.",
      "Rewrite the prompt adding a ROLE: 'You are a project manager.'",
      "Add the TASK and AUDIENCE: 'Write a weekly status update for executive stakeholders.'",
      "Add CONTEXT: paste 3–4 bullet points of what happened this week.",
      "Add CONSTRAINTS + FORMAT: 'Keep it under 150 words. Use three sections: Progress, Risks, Next steps.'",
      "Send the structured prompt and compare the two outputs side by side.",
    ],
    expectedOutput:
      "The structured prompt should yield a concise, well-organized update in the requested three sections, in an executive tone, versus a generic and unfocused first attempt.",
    solution:
      "Model prompt: 'You are a project manager. Write a weekly status update for executive stakeholders. Context: [your bullets]. Keep it under 150 words. Use three sections — Progress, Risks, Next steps — with 2–3 bullets each.' The improvement comes from explicitly supplying role, audience, context, length, and a fixed section structure.",
  },
  {
    id: "d1-lab-2",
    title: "Decompose a complex deliverable",
    objective:
      "Use task decomposition to produce a multi-section document reliably.",
    difficulty: "Intermediate",
    estimatedTime: "25 min",
    prerequisites: ["Completed Lab 1", "A set of raw notes to work from"],
    steps: [
      "Prompt Claude to STEP 1: 'Extract and group the distinct requirements from these notes.' Review the groups.",
      "STEP 2: 'Propose a section outline for a requirements document based on those groups.' Approve or adjust the outline.",
      "STEP 3: 'Expand each outlined section into 1–2 paragraphs.' Do this section by section.",
      "STEP 4: 'Review the full draft for gaps, contradictions, and missing acceptance criteria; list what to add.'",
      "Apply the review suggestions and assemble the final document.",
    ],
    expectedOutput:
      "A structured requirements document assembled from validated intermediate steps, with a review pass that surfaces gaps a one-shot prompt would miss.",
    solution:
      "The key is to validate each stage before moving on. Extract → outline → expand → review isolates errors and keeps the final document complete and consistent, which a single 'write the whole doc' prompt rarely achieves.",
  },
  {
    id: "d1-lab-3",
    title: "Adapt strategy by task type",
    objective:
      "Experience how brainstorming, analysis, and drafting each need a different prompting approach.",
    difficulty: "Intermediate",
    estimatedTime: "20 min",
    prerequisites: ["Access to Claude"],
    steps: [
      "BRAINSTORM: 'Generate 12 distinct campaign angles for [product], varying tone; number them.' Note the breadth.",
      "ANALYZE: Pick 2 angles and prompt: 'Compare these two across reach, cost, and brand fit; give pros/cons and a recommendation with justification.'",
      "DRAFT: For the chosen angle, prompt: 'Draft a 100-word social post for [audience], friendly tone, one CTA.'",
      "ITERATE: Give one targeted edit, e.g., 'Make it 20% shorter and add urgency.'",
      "Reflect on how the prompt shape changed for each task type.",
    ],
    expectedOutput:
      "Three qualitatively different outputs: a broad idea list, a structured comparison with a justified recommendation, and a polished short draft refined by one iteration.",
    solution:
      "Brainstorming = divergent (many options). Analysis = structured dimensions + justification. Drafting = audience/tone/length/format + iteration. Matching prompt shape to task type is the core Domain 1 skill.",
  },
];
