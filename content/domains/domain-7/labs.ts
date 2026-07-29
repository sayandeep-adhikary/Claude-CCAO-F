import type { Lab } from "@/lib/types";

export const domain7Labs: Lab[] = [
  {
    id: "d7-lab-1",
    title: "Diagnose and fix an underperforming prompt",
    objective:
      "Practice systematic prompt debugging by changing one variable at a time.",
    difficulty: "Beginner",
    estimatedTime: "20 min",
    prerequisites: ["A prompt that currently underperforms"],
    steps: [
      "Run the weak prompt and write down exactly what's wrong (vague? wrong format? missing facts?).",
      "Make ONE change addressing the top issue (e.g., add audience). Re-run and compare.",
      "Make the next single change (e.g., add an output template). Re-run and compare.",
      "Continue one change at a time until the output meets your bar.",
      "Record which single change gave the biggest improvement.",
    ],
    expectedOutput:
      "A before/after trail showing which specific changes fixed the output, ending in a prompt that meets your quality bar.",
    solution:
      "Systematic debugging isolates cause and effect: name the failure mode, change one variable, re-test. Most 'bad AI' is really an under-specified prompt fixed by adding audience, constraints, and a format template.",
  },
  {
    id: "d7-lab-2",
    title: "A/B test two prompt versions",
    objective:
      "Use evidence, not gut feel, to choose the better prompt.",
    difficulty: "Intermediate",
    estimatedTime: "25 min",
    prerequisites: ["Completed Lab 1", "A set of 5 representative inputs"],
    steps: [
      "Write two prompt variants (A and B) for the same task.",
      "Define 3–4 quality criteria (accuracy, completeness, tone, format).",
      "Run both variants on the same 5 inputs.",
      "Score each output against the criteria and total the scores.",
      "Pick the winner and note why it won.",
    ],
    expectedOutput:
      "A scored comparison table across 5 inputs that objectively identifies the stronger prompt.",
    solution:
      "A/B testing on identical inputs against explicit criteria removes guesswork. This is the disciplined core of optimization: measure, compare, and keep what demonstrably works.",
  },
  {
    id: "d7-lab-3",
    title: "Optimize a slow, error-prone workflow",
    objective:
      "Apply multiple levers — decomposition, model right-sizing, grounding, and verification — to improve a workflow.",
    difficulty: "Advanced",
    estimatedTime: "30 min",
    prerequisites: ["A multi-step AI workflow with known issues"],
    steps: [
      "List the workflow's problems: which steps are slow, costly, or error-prone?",
      "Decompose any overloaded single-prompt step into ordered sub-steps.",
      "Right-size models: assign a cheaper/faster tier to simple steps, a capable tier to hard ones.",
      "Ground fact-heavy steps in an authoritative knowledge source; add a verification checkpoint.",
      "Re-run end to end and compare speed, cost, and error rate to the baseline.",
    ],
    expectedOutput:
      "A revised workflow that is faster, cheaper, and more accurate than the baseline, with the specific levers documented.",
    solution:
      "Optimization combines Domain skills: decomposition (D1), verification & grounding (D2/D5), and model right-sizing/context management (D3). Measure against a baseline so improvements are proven, not assumed.",
  },
];
