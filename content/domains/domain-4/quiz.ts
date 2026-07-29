import type { Question } from "@/lib/types";

export const domain4Quiz: Question[] = [
  // ---------- Multiple choice (10) ----------
  {
    id: "d4-mcq-1",
    type: "mcq",
    domain: 4,
    prompt:
      "You are asked to redesign a slow manual approval process. What is the best first step using Claude?",
    options: [
      "Immediately have Claude write the final new process",
      "Have Claude help analyze the current process, requirements, and pain points before proposing changes",
      "Replace the whole team with an AI agent",
      "Skip analysis and pick a tool at random",
    ],
    answer: [1],
    explanation:
      "Solution design starts with understanding the current state, requirements, and pain points. Using Claude to analyze requirements and use cases first leads to grounded, relevant redesign rather than a guess.",
  },
  {
    id: "d4-mcq-2",
    type: "mcq",
    domain: 4,
    prompt:
      "Which best describes 'augmenting' a workflow with Claude versus 'redesigning' it?",
    options: [
      "Augmenting replaces humans entirely; redesigning changes nothing",
      "Augmenting adds Claude to assist existing steps; redesigning rethinks the process around new capabilities",
      "They are identical",
      "Augmenting is only for engineers",
    ],
    answer: [1],
    explanation:
      "Augmenting inserts Claude to speed up or improve existing steps; redesigning rethinks the end-to-end process to take advantage of what AI enables. Both are valid integration strategies.",
  },
  {
    id: "d4-mcq-3",
    type: "mcq",
    domain: 4,
    prompt:
      "When communicating Claude's value to stakeholders, which approach is most responsible?",
    options: [
      "Promise it will fully automate everything with zero errors",
      "Present concrete benefits alongside honest limitations and where human oversight is needed",
      "Avoid mentioning any limitations to build enthusiasm",
      "Claim it removes the need for review",
    ],
    answer: [1],
    explanation:
      "Communicating value and limitations means being honest about both — real benefits plus constraints and required human oversight — so stakeholders set realistic expectations.",
  },
  {
    id: "d4-mcq-4",
    type: "mcq",
    domain: 4,
    prompt:
      "A cross-functional team is unsure where AI could help most. How can Claude assist in use-case identification?",
    options: [
      "By deciding the company strategy unilaterally",
      "By helping map the workflow, surface repetitive/high-effort steps, and brainstorm candidate use cases to evaluate",
      "By refusing to help without code",
      "By generating random ideas with no structure",
    ],
    answer: [1],
    explanation:
      "Claude can analyze a workflow, highlight repetitive or high-effort steps, and brainstorm candidate use cases — which humans then evaluate for feasibility and value.",
  },
  {
    id: "d4-mcq-5",
    type: "mcq",
    domain: 4,
    prompt:
      "Which is the best example of using Claude for process optimization?",
    options: [
      "Asking it to guess KPIs with no data",
      "Providing the current steps and constraints and asking it to identify bottlenecks and propose prioritized improvements",
      "Having it delete steps at random",
      "Asking it to make the process longer",
    ],
    answer: [1],
    explanation:
      "Optimization works best when Claude is given the real steps and constraints and asked to surface bottlenecks and prioritized, justified improvements.",
  },
  {
    id: "d4-mcq-6",
    type: "mcq",
    domain: 4,
    prompt:
      "During solution design, why is iteration important?",
    options: [
      "It is not — the first design is always final",
      "Early designs are hypotheses; iterating with feedback and testing refines them toward a workable solution",
      "Iteration only wastes time",
      "Iteration means restarting from scratch each time",
    ],
    answer: [1],
    explanation:
      "Solution design is iterative: initial designs are refined through feedback, prototyping, and testing. Claude supports this cycle of design → review → improve.",
  },
  {
    id: "d4-mcq-7",
    type: "mcq",
    domain: 4,
    prompt:
      "Which task is an appropriate scope for an Associate versus an escalation to Architects/Developers?",
    options: [
      "Designing an enterprise-scale API integration architecture",
      "Using Claude to draft a requirements summary and propose a workflow improvement",
      "Building a production agentic system against APIs",
      "Machine-learning model training",
    ],
    answer: [1],
    explanation:
      "Associates translate business needs into effective Claude usage (requirements, planning, workflow design). Enterprise architectures, API/agentic engineering, and ML training are escalated to Architects/Developers.",
  },
  {
    id: "d4-mcq-8",
    type: "mcq",
    domain: 4,
    prompt:
      "What should you do before integrating Claude into an existing workflow?",
    options: [
      "Nothing — just insert it everywhere",
      "Understand the current steps, roles, data flows, and where AI adds value or risk",
      "Remove all human checkpoints",
      "Assume it fits without analysis",
    ],
    answer: [1],
    explanation:
      "Effective integration requires mapping the current workflow — steps, roles, data, handoffs — to find where Claude adds value and where risks (e.g., sensitive data, review needs) exist.",
  },
  {
    id: "d4-mcq-9",
    type: "mcq",
    domain: 4,
    prompt:
      "A stakeholder asks whether Claude can 'just run the whole process unattended.' Best response?",
    options: [
      "Yes, remove all humans immediately",
      "Explain where automation is safe, where human review/checkpoints remain necessary, and propose a phased approach",
      "Refuse to discuss limitations",
      "Promise perfection to win buy-in",
    ],
    answer: [1],
    explanation:
      "Responsible integration keeps human checkpoints where needed and phases adoption. Communicating this balance sets realistic expectations and manages risk.",
  },
  {
    id: "d4-mcq-10",
    type: "mcq",
    domain: 4,
    prompt:
      "Which sequence best reflects a sound Claude-assisted solution-design flow?",
    options: [
      "Deploy → analyze → maybe define requirements later",
      "Analyze requirements → design → prototype/iterate → validate → integrate",
      "Integrate → hope → done",
      "Pick a tool → force the process to fit it",
    ],
    answer: [1],
    explanation:
      "A sound flow moves from understanding requirements to designing, prototyping/iterating, validating, and then integrating — not deploying before understanding the problem.",
  },

  // ---------- True / False (5) ----------
  {
    id: "d4-tf-1",
    type: "truefalse",
    domain: 4,
    prompt:
      "True or False: Integrating Claude should begin with understanding the existing workflow and requirements.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Analysis of the current state and requirements grounds any augmentation or redesign.",
  },
  {
    id: "d4-tf-2",
    type: "truefalse",
    domain: 4,
    prompt:
      "True or False: Communicating Claude's value to stakeholders should omit limitations to maximize buy-in.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Honest communication of both value and limitations sets realistic expectations and builds durable trust.",
  },
  {
    id: "d4-tf-3",
    type: "truefalse",
    domain: 4,
    prompt:
      "True or False: 'Augmenting' a workflow means rethinking the whole process, while 'redesigning' means only adding a small helper.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. It is the reverse: augmenting adds assistance to existing steps; redesigning rethinks the process.",
  },
  {
    id: "d4-tf-4",
    type: "truefalse",
    domain: 4,
    prompt:
      "True or False: Designing enterprise-scale integrations and agentic systems is within the Associate scope.",
    options: ["True", "False"],
    answer: [1],
    explanation:
      "False. Those belong to Architect/Developer scope; Associates escalate such technical work.",
  },
  {
    id: "d4-tf-5",
    type: "truefalse",
    domain: 4,
    prompt:
      "True or False: Solution design is iterative, refining early designs through feedback and testing.",
    options: ["True", "False"],
    answer: [0],
    explanation:
      "True. Designs are hypotheses refined via feedback, prototyping, and validation.",
  },

  // ---------- Scenario (5) ----------
  {
    id: "d4-sc-1",
    type: "scenario",
    domain: 4,
    prompt:
      "Scenario: Support wants to cut response time. Before any tool choice, what should you have Claude help with first?",
    options: [
      "Write the final macros immediately",
      "Analyze current ticket flow, categorize common requests, and identify high-volume repetitive steps to target",
      "Fire half the team",
      "Buy the most expensive AI plan",
    ],
    answer: [1],
    explanation:
      "Start by analyzing the workflow and use cases — categorizing tickets and finding repetitive, high-volume steps — so improvements target real bottlenecks.",
  },
  {
    id: "d4-sc-2",
    type: "scenario",
    domain: 4,
    prompt:
      "Scenario: You'll augment a content workflow: research → outline → draft → review. Where should human review clearly remain?",
    options: [
      "Nowhere — automate end to end",
      "At the final review/approval before publishing, plus fact-checking of AI-drafted claims",
      "Only at the research step",
      "Reviews are unnecessary with AI",
    ],
    answer: [1],
    explanation:
      "Augmentation keeps humans at critical checkpoints — here, final approval and fact-checking of AI content — while Claude accelerates research, outlining, and drafting.",
  },
  {
    id: "d4-sc-3",
    type: "scenario",
    domain: 4,
    prompt:
      "Scenario: A director asks for a one-slide summary of a proposed Claude rollout's benefits and risks. What should it include?",
    options: [
      "Only benefits, to secure funding",
      "Concrete benefits, honest limitations, required human oversight, and a phased plan",
      "Technical API diagrams only",
      "A promise of zero errors",
    ],
    answer: [1],
    explanation:
      "Stakeholder communication should pair benefits with limitations, the oversight model, and a phased adoption plan — realistic and decision-useful.",
  },
  {
    id: "d4-sc-4",
    type: "scenario",
    domain: 4,
    prompt:
      "Scenario: Mid-rollout, users report the AI step misses edge cases. What is the best iterative response?",
    options: [
      "Abandon the whole project",
      "Gather the failing examples, refine the design/prompts/checkpoints, and re-test",
      "Ignore the feedback",
      "Escalate to Developers without trying to adjust",
    ],
    answer: [1],
    explanation:
      "Iteration means collecting real failure cases, refining the solution (prompts, steps, checkpoints), and re-testing — adjusting based on feedback and results.",
  },
  {
    id: "d4-sc-5",
    type: "scenario",
    domain: 4,
    prompt:
      "Scenario: A proposed use case requires building a custom production API integration and an autonomous agent. As an Associate, what is appropriate?",
    options: [
      "Build the production API and agent yourself",
      "Scope and document the need, then escalate the technical implementation to Architects/Developers",
      "Tell the stakeholder it's impossible",
      "Ignore the request",
    ],
    answer: [1],
    explanation:
      "Associates recognize the limits of their scope: capture the requirements and escalate API/agentic engineering to the appropriate technical roles.",
  },

  // ---------- Fill in the blank (5) ----------
  {
    id: "d4-fill-1",
    type: "fill",
    domain: 4,
    prompt:
      "Adding Claude to assist existing steps without rethinking the whole process is called ____ the workflow.",
    options: ["augmenting", "deleting", "encrypting", "freezing"],
    answer: [0],
    explanation: "Augmenting assists existing steps; redesigning rethinks the process.",
  },
  {
    id: "d4-fill-2",
    type: "fill",
    domain: 4,
    prompt:
      "Refining an early solution design through feedback and testing is called ____.",
    options: ["iteration", "termination", "duplication", "obfuscation"],
    answer: [0],
    explanation: "Solution design is iterative, refined via feedback and testing.",
  },
  {
    id: "d4-fill-3",
    type: "fill",
    domain: 4,
    prompt:
      "Handing complex technical implementation to Architects/Developers is called ____.",
    options: ["escalation", "delegation to AI", "automation", "deprecation"],
    answer: [0],
    explanation: "Associates escalate work beyond their scope to specialists.",
  },
  {
    id: "d4-fill-4",
    type: "fill",
    domain: 4,
    prompt:
      "Before integration, you should analyze current steps, roles, and ____ flows to find value and risk.",
    options: ["data", "traffic", "air", "cash-only"],
    answer: [0],
    explanation: "Mapping data flows reveals where AI adds value and where risk lives.",
  },
  {
    id: "d4-fill-5",
    type: "fill",
    domain: 4,
    prompt:
      "Stakeholder communication should present both benefits and ____.",
    options: ["limitations", "passwords", "salaries", "source code"],
    answer: [0],
    explanation: "Honest communication pairs value with limitations and oversight needs.",
  },
];
