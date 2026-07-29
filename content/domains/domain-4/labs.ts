import type { Lab } from "@/lib/types";

export const domain4Labs: Lab[] = [
  {
    id: "d4-lab-1",
    title: "Map a workflow and find AI opportunities",
    objective:
      "Use Claude to analyze an existing process and surface high-value, low-risk automation opportunities.",
    difficulty: "Beginner",
    estimatedTime: "20 min",
    prerequisites: ["A real workflow you know well (5–10 steps)"],
    steps: [
      "Write out the current workflow step by step, including who does each step and what data flows through it.",
      "Ask Claude: 'For each step, rate effort (low/med/high) and repetitiveness, and flag any sensitive data.'",
      "Ask Claude to propose 3 candidate use cases where it could augment the workflow, with expected benefit and risk.",
      "Mark which steps must keep a human checkpoint and why.",
      "Pick one high-value, low-risk use case to pursue first.",
    ],
    expectedOutput:
      "An annotated workflow map, three candidate use cases with benefit/risk, and a chosen first target plus human-checkpoint notes.",
    solution:
      "Good integration starts with mapping the current state. Target repetitive, high-effort, low-sensitivity steps first, and preserve human checkpoints where stakes or data sensitivity demand them. This grounds redesign in real needs rather than hype.",
  },
  {
    id: "d4-lab-2",
    title: "Requirements-to-design in iterations",
    objective:
      "Practice the analyze → design → iterate loop for a small solution.",
    difficulty: "Intermediate",
    estimatedTime: "30 min",
    prerequisites: ["Completed Lab 1", "A target use case"],
    steps: [
      "Ask Claude to draft a requirements summary for your chosen use case (goals, inputs, outputs, constraints, success criteria).",
      "Ask Claude to propose a first solution design that meets those requirements.",
      "Critique the design: list 3 gaps or edge cases it misses.",
      "Feed the gaps back and ask Claude to revise the design (iteration 2).",
      "Define how you'd validate the design with a small test before rollout.",
    ],
    expectedOutput:
      "A requirements summary, two design iterations showing improvement, and a lightweight validation plan.",
    solution:
      "Designs are hypotheses. The value comes from the iteration loop: surface gaps, refine, and validate cheaply before committing. This mirrors 'use Claude to support solution design, development, and iteration.'",
  },
  {
    id: "d4-lab-3",
    title: "Stakeholder value-and-limitations brief",
    objective:
      "Communicate a Claude rollout honestly to non-technical stakeholders.",
    difficulty: "Intermediate",
    estimatedTime: "20 min",
    prerequisites: ["A use case with a rough plan"],
    steps: [
      "Ask Claude to draft a one-page brief with sections: Benefits, Limitations, Human oversight, Phased plan, and Ask.",
      "Ensure the Limitations section names real constraints (hallucination risk, data sensitivity, review needs).",
      "Rewrite the brief for a non-technical audience: plain language, no jargon.",
      "Add a short FAQ answering 'Can it run unattended?' and 'What could go wrong?'",
      "Review for honesty: would this set realistic expectations?",
    ],
    expectedOutput:
      "A concise, jargon-free stakeholder brief that pairs benefits with limitations, an oversight model, and a phased plan.",
    solution:
      "Trustworthy stakeholder communication never hides limitations. Pairing benefits with honest constraints, a clear oversight model, and a phased plan is what 'communicate Claude's value and limitations' means in practice.",
  },
];
