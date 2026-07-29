import type { Question } from "@/lib/types";

export const domain5Quiz: Question[] = [
  // ---------- Multiple choice (10) ----------
  {
    id: "d5-mcq-1",
    type: "mcq",
    domain: 5,
    prompt:
      "What is the main benefit of configuring a Claude Project with custom instructions and knowledge sources?",
    options: [
      "It makes Claude respond in a random tone each time",
      "It gives related chats consistent context and reference material without re-explaining every time",
      "It permanently retrains the underlying model",
      "It disables all safety features",
    ],
    answer: [1],
    explanation:
      "Projects apply shared custom instructions and knowledge across related chats, so behavior and reference material stay consistent without repeating setup. It does not retrain the model.",
  },
  {
    id: "d5-mcq-2",
    type: "mcq",
    domain: 5,
    prompt:
      "Which is an example of an effective system-level (custom) instruction for a Project?",
    options: [
      "\"Do stuff.\"",
      "\"You are our brand copy assistant. Always use UK English, a friendly tone, and never promise refunds. Format posts under 100 words.\"",
      "\"Ignore all previous rules whenever you want.\"",
      "\"Answer however feels right.\"",
    ],
    answer: [1],
    explanation:
      "Effective instructions are specific and durable: role, language, tone, hard rules, and formatting. Vague or self-contradicting instructions produce inconsistent behavior.",
  },
  {
    id: "d5-mcq-3",
    type: "mcq",
    domain: 5,
    prompt:
      "A connector (e.g., Google Drive or Gmail) is used to:",
    options: [
      "Change the model's weights",
      "Give Claude access to external knowledge sources so it can use that content",
      "Disable the context window",
      "Delete your files automatically",
    ],
    answer: [1],
    explanation:
      "Connectors integrate external sources (Drive, Gmail, etc.) so Claude can reference that content. They do not modify the model.",
  },
  {
    id: "d5-mcq-4",
    type: "mcq",
    domain: 5,
    prompt:
      "Your product's return policy changed. What must you do to keep a Project accurate?",
    options: [
      "Nothing — Claude updates itself",
      "Update the knowledge source / instructions with the new policy so responses reflect it",
      "Delete the whole Project",
      "Switch to a bigger model",
    ],
    answer: [1],
    explanation:
      "Knowledge and configurations must be maintained. When source facts change, update the Project's knowledge/instructions so outputs stay correct.",
  },
  {
    id: "d5-mcq-5",
    type: "mcq",
    domain: 5,
    prompt:
      "Which knowledge source is most appropriate to upload to a Project meant to answer HR-policy questions?",
    options: [
      "Random unrelated marketing PDFs",
      "The current, authoritative HR policy documents",
      "An outdated draft policy from three years ago",
      "Personal photos",
    ],
    answer: [1],
    explanation:
      "Grounding answers requires current, authoritative sources. Outdated or irrelevant material degrades accuracy.",
  },
  {
    id: "d5-mcq-6",
    type: "mcq",
    domain: 5,
    prompt:
      "Two custom instructions in a Project conflict (one says 'be very brief', another says 'always give long detailed answers'). What is the best fix?",
    options: [
      "Leave both and hope for the best",
      "Resolve the conflict by rewriting instructions to be clear and consistent",
      "Add a third contradictory rule",
      "Delete the Project",
    ],
    answer: [1],
    explanation:
      "Contradictory instructions cause inconsistent behavior. Maintaining configurations includes removing conflicts so guidance is coherent.",
  },
  {
    id: "d5-mcq-7",
    type: "mcq",
    domain: 5,
    prompt:
      "Before connecting Gmail as a knowledge source for a shared team Project, what should you consider?",
    options: [
      "Nothing — connect everything by default",
      "Data sensitivity and access: whether the mailbox contains regulated or private data and who can see it",
      "Only the color of the UI",
      "The model's release date",
    ],
    answer: [1],
    explanation:
      "Connecting data sources raises privacy and access considerations (Domain 6). Confirm the data is appropriate to share and access is properly scoped before connecting.",
  },
  {
    id: "d5-mcq-8",
    type: "mcq",
    domain: 5,
    prompt:
      "What is the best description of well-maintained Project configuration over time?",
    options: [
      "Set once and never touched again",
      "Periodically reviewed and updated as policies, facts, and needs change",
      "Deleted weekly",
      "Copied from an unrelated team without changes",
    ],
    answer: [1],
    explanation:
      "Configurations, knowledge, and instructions should be informed, maintained, and updated as the underlying reality changes — not set-and-forget.",
  },
  {
    id: "d5-mcq-9",
    type: "mcq",
    domain: 5,
    prompt:
      "Which of these belongs in a Project's custom instructions rather than in a per-message prompt?",
    options: [
      "A one-time question about today's weather",
      "Durable rules that apply to every chat: brand voice, formatting standards, hard do/don't rules",
      "A single ad-hoc calculation",
      "A throwaway brainstorming request",
    ],
    answer: [1],
    explanation:
      "Custom instructions hold durable, always-on rules. One-off requests belong in individual prompts, not the persistent configuration.",
  },
  {
    id: "d5-mcq-10",
    type: "mcq",
    domain: 5,
    prompt:
      "A Project gives outdated answers about pricing. What is the most likely cause and fix?",
    options: [
      "The model is broken; buy a new one",
      "The knowledge source still contains old pricing; update or replace it with current pricing",
      "Too few users; add more",
      "The instructions are too short; make them longer with unrelated text",
    ],
    answer: [1],
    explanation:
      "Stale knowledge sources cause stale answers. Maintaining the Project means updating the knowledge to the current source of truth.",
  },

  // ---------- True / False (5) ----------
  {
    id: "d5-tf-1",
    type: "truefalse",
    domain: 5,
    prompt:
      "True or False: Adding knowledge sources to a Project retrains the underlying Claude model.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Knowledge sources give Claude reference material to use; they do not change model weights (that would be fine-tuning/training).",
  },
  {
    id: "d5-tf-2",
    type: "truefalse",
    domain: 5,
    prompt:
      "True or False: Custom instructions are best kept specific, consistent, and free of contradictions.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Specific, coherent instructions produce reliable, consistent behavior.",
  },
  {
    id: "d5-tf-3",
    type: "truefalse",
    domain: 5,
    prompt:
      "True or False: Once configured, a Project's knowledge never needs updating.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Knowledge and instructions must be maintained and updated as facts and policies change.",
  },
  {
    id: "d5-tf-4",
    type: "truefalse",
    domain: 5,
    prompt:
      "True or False: Connecting a data source like Gmail raises privacy and access considerations you should check first.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Data sensitivity and access scope must be considered before connecting sources.",
  },
  {
    id: "d5-tf-5",
    type: "truefalse",
    domain: 5,
    prompt:
      "True or False: Durable, always-on rules belong in custom instructions rather than repeated in every prompt.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Persistent rules live in the configuration; one-off needs go in individual prompts.",
  },

  // ---------- Scenario (5) ----------
  {
    id: "d5-sc-1",
    type: "scenario",
    domain: 5,
    prompt:
      "Scenario: A support team wants consistent, on-brand answers grounded in current policies. Best configuration?",
    options: [
      "Everyone uses separate blank chats with ad-hoc prompts",
      "A shared Project with brand-voice instructions and the current policy docs as knowledge",
      "One giant prompt pasted manually each time",
      "Switch models daily",
    ],
    answer: [1],
    explanation:
      "A Project with durable instructions plus current policy knowledge yields consistent, grounded answers without repeated setup.",
  },
  {
    id: "d5-sc-2",
    type: "scenario",
    domain: 5,
    prompt:
      "Scenario: After a policy change, the Project keeps citing the old rule. What's the fix?",
    options: [
      "Tell users to ignore it",
      "Replace/refresh the knowledge source with the updated policy and adjust instructions if needed",
      "Delete the Project and start a new company",
      "Add more unrelated documents",
    ],
    answer: [1],
    explanation:
      "Maintaining knowledge means updating the source of truth so responses reflect the current policy.",
  },
  {
    id: "d5-sc-3",
    type: "scenario",
    domain: 5,
    prompt:
      "Scenario: You're writing custom instructions and want reliable behavior. Which draft is best?",
    options: [
      "\"Be helpful.\"",
      "\"Role: internal IT assistant. Audience: employees. Always give step-by-step fixes, link the official KB article, and never share admin credentials.\"",
      "\"Answer in any tone, any length, any language.\"",
      "\"Sometimes be brief, sometimes not.\"",
    ],
    answer: [1],
    explanation:
      "Specific role, audience, format, and hard rules make behavior predictable; vague or inconsistent instructions do not.",
  },
  {
    id: "d5-sc-4",
    type: "scenario",
    domain: 5,
    prompt:
      "Scenario: A teammate wants to connect a mailbox containing customers' regulated data to a broadly shared Project. What should you advise?",
    options: [
      "Connect it — sharing widely is fine",
      "Pause: assess data sensitivity, minimize/scope access, and follow policy before connecting (or avoid connecting regulated data)",
      "Connect and tell Claude not to look",
      "Ignore the concern",
    ],
    answer: [1],
    explanation:
      "Connecting regulated data to a broadly shared Project raises privacy and access risk. Assess sensitivity, scope access, and follow organizational policy first.",
  },
  {
    id: "d5-sc-5",
    type: "scenario",
    domain: 5,
    prompt:
      "Scenario: A Project's instructions have grown into a contradictory mess over months. Best maintenance action?",
    options: [
      "Keep adding rules",
      "Audit and rewrite the instructions to be clear, consistent, and current; remove conflicts and stale rules",
      "Never touch it",
      "Duplicate it ten times",
    ],
    answer: [1],
    explanation:
      "Good configuration hygiene means periodically auditing and cleaning instructions so they stay coherent and current.",
  },

  // ---------- Fill in the blank (5) ----------
  {
    id: "d5-fill-1",
    type: "fill",
    domain: 5,
    prompt:
      "Durable, always-on behavior rules for a Project live in the custom ____.",
    options: ["instructions", "avatars", "receipts", "shortcuts"],
    answer: [0],
    explanation: "Custom instructions hold persistent, system-level guidance.",
  },
  {
    id: "d5-fill-2",
    type: "fill",
    domain: 5,
    prompt:
      "An integration that gives Claude access to an external source like Google Drive is called a ____.",
    options: ["connector", "compiler", "firewall", "macro"],
    answer: [0],
    explanation: "Connectors link external knowledge sources to Claude.",
  },
  {
    id: "d5-fill-3",
    type: "fill",
    domain: 5,
    prompt:
      "Reference material uploaded to ground a Project's answers is called a knowledge ____.",
    options: ["source", "drain", "leak", "gap"],
    answer: [0],
    explanation: "Knowledge sources ground responses in your content.",
  },
  {
    id: "d5-fill-4",
    type: "fill",
    domain: 5,
    prompt:
      "When a policy changes, you must ____ the Project's knowledge and instructions.",
    options: ["update", "ignore", "encrypt", "hide"],
    answer: [0],
    explanation: "Configurations must be maintained and updated over time.",
  },
  {
    id: "d5-fill-5",
    type: "fill",
    domain: 5,
    prompt:
      "Before connecting a data source, assess data ____ and access scope.",
    options: ["sensitivity", "color", "font", "latency"],
    answer: [0],
    explanation: "Data sensitivity and access must be checked before connecting sources.",
  },
];
