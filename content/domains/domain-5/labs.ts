import type { Lab } from "@/lib/types";

export const domain5Labs: Lab[] = [
  {
    id: "d5-lab-1",
    title: "Write effective custom instructions",
    objective:
      "Draft durable, consistent system-level instructions that produce reliable behavior.",
    difficulty: "Beginner",
    estimatedTime: "20 min",
    prerequisites: ["Access to Claude Projects", "A recurring assistant use case"],
    steps: [
      "Pick a role for the assistant (e.g., internal IT helper, brand copywriter).",
      "Draft instructions covering: role, audience, tone/language, formatting standards, and 2–3 hard do/don't rules.",
      "Read them back and remove anything vague ('be helpful') or contradictory.",
      "Create a Project, paste the instructions, and run 3 varied test prompts.",
      "Note any inconsistent behavior and tighten the instruction that caused it.",
    ],
    expectedOutput:
      "A concise instruction set that yields consistent tone, format, and rule-following across different prompts.",
    solution:
      "Reliable behavior comes from specific, coherent instructions: role + audience + tone + format + hard rules. Vague or conflicting rules are the top cause of inconsistent Project behavior.",
  },
  {
    id: "d5-lab-2",
    title: "Ground a Project in knowledge sources",
    objective:
      "Attach authoritative knowledge so answers are grounded and current.",
    difficulty: "Intermediate",
    estimatedTime: "25 min",
    prerequisites: ["Completed Lab 1", "A current policy/FAQ document"],
    steps: [
      "Upload the current, authoritative document(s) to your Project as knowledge sources.",
      "Ask a question whose answer is in the document and verify Claude uses it correctly.",
      "Introduce a change: edit the document to a new value (e.g., a new refund window).",
      "Re-upload/refresh the knowledge source and confirm answers now reflect the new value.",
      "Write a one-line rule for how often this source should be reviewed.",
    ],
    expectedOutput:
      "A grounded Project whose answers change correctly when the underlying knowledge source is updated.",
    solution:
      "Knowledge sources ground answers but must be maintained. When the source changes, refresh it — stale sources are the classic cause of outdated answers. Adding knowledge grounds responses; it does not retrain the model.",
  },
  {
    id: "d5-lab-3",
    title: "Connector readiness & data-sensitivity check",
    objective:
      "Decide responsibly whether to connect an external data source.",
    difficulty: "Intermediate",
    estimatedTime: "20 min",
    prerequisites: ["Awareness of your org's data policy"],
    steps: [
      "Choose a candidate source (e.g., a Google Drive folder or a mailbox).",
      "Inventory what data it contains and classify sensitivity (public / internal / regulated).",
      "Identify who would gain access to that data via the Project, and whether that's appropriate.",
      "Decide: connect as-is, connect a scoped/redacted subset, or don't connect.",
      "Document the decision and the policy it aligns with.",
    ],
    expectedOutput:
      "A short readiness assessment ending in a justified connect / scope / don't-connect decision aligned to policy.",
    solution:
      "Connectors are powerful but raise privacy and access risk. Assess data sensitivity and who can see it, minimize/scope access, and follow policy — avoid exposing regulated data to broadly shared Projects. This links Configuration (D5) to Governance (D6).",
  },
];
