import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { Mermaid } from "@/components/mermaid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Domain3Content() {
  return (
    <div className="lesson-content space-y-4">
      <h2 id="overview">Overview</h2>
      <p>
        <strong>Product and Model Selection</strong> is about choosing the right{" "}
        <em>tool for the job</em> inside Claude. That means two decisions: which{" "}
        <strong>product feature</strong> to use (a quick chat, a Project, research, or an
        artifact) and which <strong>model tier</strong> to run (Haiku, Sonnet, or Opus).
        Good choices balance three competing forces — <strong>quality</strong>,{" "}
        <strong>speed</strong>, and <strong>cost</strong> — and respect the model&apos;s{" "}
        <strong>context limits</strong>.
      </p>
      <p>This domain is <strong>12% of the exam</strong>.</p>

      <Callout type="exam-tip" title="The one rule that answers most questions">
        <strong>Match the model to the task.</strong> Never default to the most capable
        (most expensive) model for everything, and never force a cheap model onto work that
        genuinely needs deep reasoning. The right answer is almost always the one that fits
        the task&apos;s cost/speed/quality profile.
      </Callout>

      <h2 id="why-it-exists">Why it exists</h2>
      <p>
        Every request has a budget — of money, of time, and of the reader&apos;s patience.
        Using a powerful model for a trivial task is like couriering a sticky note by
        overnight air freight: it works, but it wastes money and time. Using a small model
        for a subtle reasoning task is like asking an intern to argue a supreme-court case.
        Selection exists so that each task gets <em>just enough</em> capability — no more, no
        less.
      </p>

      <h2 id="model-tiers">Deep explanation: the model tiers</h2>
      <p>
        Claude comes in a family of models. You do not need memorized benchmark numbers for
        this exam — you need the <em>positioning</em> and when to reach for each.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Tier</th>
              <th className="py-2 pr-4">Optimized for</th>
              <th className="py-2 pr-4">Reach for it when…</th>
              <th className="py-2">Trade-off</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4 font-medium">Haiku</td>
              <td className="py-2 pr-4">Speed &amp; low cost</td>
              <td className="py-2 pr-4">High volume, simple, latency-sensitive</td>
              <td className="py-2">Least deep reasoning</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Sonnet</td>
              <td className="py-2 pr-4">Balance</td>
              <td className="py-2 pr-4">Everyday work needing solid quality &amp; speed</td>
              <td className="py-2">Middle ground on all axes</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Opus</td>
              <td className="py-2 pr-4">Deep reasoning &amp; quality</td>
              <td className="py-2 pr-4">Complex, nuanced, high-stakes, low volume</td>
              <td className="py-2">Highest cost &amp; latency</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="remember" title="Memory hook: H-S-O = cheap → capable">
        <strong>H</strong>aiku → <strong>S</strong>onnet → <strong>O</strong>pus moves from{" "}
        <em>fast &amp; cheap</em> to <em>powerful &amp; costly</em>. Alphabetical-ish and
        capability both increase left to right.
      </Callout>

      <Mermaid
        caption="Choosing a model tier by complexity and volume"
        chart={`flowchart TD
  A{Is the task complex / high-stakes reasoning?} -- Yes --> O[Opus]
  A -- No --> B{High volume or latency-sensitive?}
  B -- Yes --> H[Haiku]
  B -- No --> S[Sonnet]`}
      />

      <h2 id="product-features">Deep explanation: the product features</h2>
      <p>
        Beyond the model, Claude offers features that shape <em>how</em> you work. Selecting
        the right one is just as important as the model tier.
      </p>

      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Chat</strong> — the default conversational surface for quick,
          back-and-forth tasks and short answers.
        </li>
        <li>
          <strong>Projects</strong> — group related chats around shared{" "}
          <em>custom instructions</em> and <em>knowledge sources</em>, so recurring work
          inherits consistent context without re-explaining.
        </li>
        <li>
          <strong>Research (deeper investigation)</strong> — for broad, open-ended questions
          that need gathering and synthesizing information from many sources.
        </li>
        <li>
          <strong>Artifacts</strong> — dedicated, editable output panels for substantial,
          reusable content (documents, code, tables) kept separate from the chat thread.
        </li>
      </ul>

      <Mermaid
        caption="Matching the product feature to the need"
        chart={`flowchart LR
  N{What do you need?} --> Q[Quick back-and-forth]
  N --> R[Recurring work with shared context]
  N --> D[Broad multi-source investigation]
  N --> A[Long reusable document or code]
  Q --> Q1[Chat]
  R --> R1[Project]
  D --> D1[Research mode]
  A --> A1[Artifact]`}
      />

      <h2 id="context-memory">Context limits &amp; memory considerations</h2>
      <p>
        The <strong>context window</strong> is the maximum amount of text — measured in{" "}
        <strong>tokens</strong> — the model can consider at once. It is large, but{" "}
        <em>finite</em>. In very long conversations the model may start to “forget” early
        details, drop constraints, or drift off task. Recognizing and managing this is an
        exam objective.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Situation</th>
              <th className="py-2">Best move</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4">Conversation is long and drifting</td>
              <td className="py-2"><strong>Restart</strong> a fresh, focused chat</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">You need to carry forward key decisions</td>
              <td className="py-2"><strong>Summarize</strong> the essentials and continue</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">The same context is needed repeatedly</td>
              <td className="py-2"><strong>Persist</strong> it in a Project&apos;s instructions/knowledge</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="remember" title="Three R-words for context: Restart · Reduce · Retain">
        When context overflows: <strong>Restart</strong> fresh, <strong>Reduce</strong> via
        summary, or <strong>Retain</strong> key facts in a Project. (Restart / Summarize /
        Persist.)
      </Callout>

      <h2 id="workflow">Workflow: choosing product + model</h2>
      <ol className="list-decimal space-y-1 pl-6">
        <li>Clarify the task&apos;s complexity, volume, and quality stakes.</li>
        <li>Pick the feature: chat, Project, research, or artifact.</li>
        <li>Pick the tier: Haiku (simple/high-volume) · Sonnet (balanced) · Opus (complex).</li>
        <li>For mixed workflows, route sub-tasks to different tiers.</li>
        <li>Watch context; summarize, restart, or persist as needed.</li>
      </ol>

      <h2 id="examples">Examples</h2>
      <Tabs defaultValue="simple" className="my-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="simple">Simple</TabsTrigger>
          <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
          <TabsTrigger value="production">Production</TabsTrigger>
          <TabsTrigger value="wrong">Incorrect vs Correct</TabsTrigger>
        </TabsList>
        <TabsContent value="simple">
          <p className="text-sm">A single selection decision.</p>
          <CodeBlock
            language="text"
            filename="simple.txt"
            code={`Task: tag 3,000 short support tickets by category.
Volume: high | Complexity: low | Stakes: low
Choice: Haiku (fast, low cost). Reserve Opus for hard cases only.`}
          />
        </TabsContent>
        <TabsContent value="intermediate">
          <p className="text-sm">Tiered routing across one workflow.</p>
          <CodeBlock
            language="text"
            filename="routing.txt"
            code={`Workflow: triage -> draft -> final polish of a nuanced exec memo
Step 1 (classify intent, high volume): Haiku
Step 2 (draft sections): Sonnet
Step 3 (nuanced synthesis + tone for the CEO): Opus
Result: cost saved on trivial steps, quality where it matters.`}
          />
        </TabsContent>
        <TabsContent value="production">
          <p className="text-sm">A Project that standardizes a recurring deliverable.</p>
          <CodeBlock
            language="text"
            filename="project-setup.md"
            code={`Project: "Monthly Board Report"
Custom instructions:
- Role: Chief of Staff. Audience: Board.
- Sections: Highlights, Metrics, Risks, Asks (in this order).
- Tone: concise, decision-focused, no jargon.
Knowledge sources:
- board_report_template.docx
- kpi_definitions.pdf
Model: Sonnet for drafting; Opus for the risk narrative.`}
          />
          <Callout type="note" title="Why a Project here">
            The report recurs monthly with the same structure and reference data. A Project
            persists that context so you never re-explain it — reducing drift and setup time.
          </Callout>
        </TabsContent>
        <TabsContent value="wrong">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <p className="mb-2 text-sm font-semibold text-destructive">Incorrect</p>
              <CodeBlock
                language="text"
                code={`We run Opus for all 50,000 daily
reminder texts to "keep quality high."
The bill and latency are enormous.`}
              />
              <p className="text-sm text-muted-foreground">
                Top model on trivial high-volume work → wasted cost &amp; speed.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="mb-2 text-sm font-semibold text-emerald-600">Correct</p>
              <CodeBlock
                language="text"
                code={`Reminder texts run on Haiku (fast, cheap).
Only the rare escalations that need
nuanced judgement route to Opus.`}
              />
              <p className="text-sm text-muted-foreground">
                Cheap tier for volume, capable tier reserved for hard cases.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <h2 id="best-practices">Best practices, mistakes &amp; anti-patterns</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Callout type="remember" title="Best practices">
          <ul className="list-disc pl-4">
            <li>Default to the cheapest tier that meets the quality bar.</li>
            <li>Reserve Opus for genuinely complex, high-stakes reasoning.</li>
            <li>Use Projects for recurring work; artifacts for reusable docs.</li>
            <li>Route sub-tasks across tiers in mixed workflows.</li>
            <li>Summarize/restart/persist to stay within context limits.</li>
          </ul>
        </Callout>
        <Callout type="mistake" title="Common mistakes & anti-patterns">
          <ul className="list-disc pl-4">
            <li>Using the top model for everything “to be safe.”</li>
            <li>Forcing a cheap model onto subtle reasoning tasks.</li>
            <li>Re-pasting the same context into one-off chats instead of a Project.</li>
            <li>Letting a conversation grow until the model forgets constraints.</li>
            <li>Using an inline reply for content that should be an artifact.</li>
          </ul>
        </Callout>
      </div>

      <Callout type="exam-tip" title="Cost & performance angle (echoes Sample 2)">
        The official Sample 2 rewards choosing a faster, lower-cost model for
        straightforward, high-volume work. Expect several items that hinge on{" "}
        <em>not</em> over-provisioning the model.
      </Callout>

      <h2 id="troubleshooting">Frequently misunderstood points</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Misconception</th>
              <th className="py-2">Reality</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4">“Best model = best choice.”</td>
              <td className="py-2">Best-fit model = best choice; top tier wastes budget on simple tasks.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Context is unlimited.”</td>
              <td className="py-2">It&apos;s finite; long chats can drift and drop details.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Projects and chats are the same.”</td>
              <td className="py-2">Projects persist shared instructions &amp; knowledge; chats don&apos;t.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Artifacts are just long messages.”</td>
              <td className="py-2">Artifacts are editable, reusable output surfaces.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="interview-questions">Common interview / discussion questions</h2>
      <Callout type="interview" title="Practice explaining these aloud">
        <ul className="list-disc pl-4">
          <li>How do you decide between Haiku, Sonnet, and Opus?</li>
          <li>Give an example of tiered model routing in one workflow.</li>
          <li>When would you create a Project instead of using a plain chat?</li>
          <li>What is the context window and how do you manage hitting its limits?</li>
          <li>When is an artifact the right output surface?</li>
        </ul>
      </Callout>
    </div>
  );
}
