import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { Mermaid } from "@/components/mermaid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Domain4Content() {
  return (
    <div className="lesson-content space-y-4">
      <h2 id="overview">Overview</h2>
      <p>
        <strong>Workflow Integration and Solution Design</strong> is where prompting skill
        turns into <em>business impact</em>. Instead of one-off answers, you use Claude to{" "}
        <strong>analyze requirements</strong>, <strong>research and plan</strong>,{" "}
        <strong>design solutions</strong>, and <strong>fit AI into real workflows</strong> —
        then explain the value and the limits to the people who depend on it.
      </p>
      <p>
        At <strong>16%</strong>, this is the <strong>second-largest domain</strong>. It
        rewards structured, business-minded thinking over clever tricks.
      </p>

      <Callout type="exam-tip" title="The mindset the exam rewards">
        Understand the problem <em>before</em> proposing a solution, keep humans in the loop
        where stakes are high, communicate limitations honestly, and{" "}
        <strong>escalate</strong> deep technical build-out to Architects/Developers.
      </Callout>

      <h2 id="why-it-exists">Why it exists</h2>
      <p>
        Most failed AI initiatives fail for non-AI reasons: nobody defined the problem,
        the tool was bolted onto a broken process, or stakeholders expected magic and got
        disappointment. This domain exists to make you the person who integrates Claude the
        <em> right</em> way — grounded in requirements, respectful of risk, and honest with
        stakeholders.
      </p>

      <h2 id="requirements-analysis">Deep explanation: analyzing requirements &amp; use cases</h2>
      <p>
        Before touching a tool, understand the <strong>current state</strong>: the steps,
        the roles, the data that flows through, and the pain points. Claude can accelerate
        this — summarizing processes, categorizing work, and surfacing repetitive or
        high-effort steps that are strong candidates for AI. Humans then judge feasibility
        and value.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Question to answer</th>
              <th className="py-2">Why it matters</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4">What is the goal / success criterion?</td>
              <td className="py-2">Keeps the solution aimed at outcomes, not activity.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">What are the current steps &amp; roles?</td>
              <td className="py-2">Reveals where AI augments vs. where humans must stay.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">What data flows through?</td>
              <td className="py-2">Surfaces sensitivity/privacy risk (see Domain 6).</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Where are the bottlenecks?</td>
              <td className="py-2">Targets effort where it pays off most.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="augment-vs-redesign">Augment vs. redesign</h2>
      <p>
        There are two integration strategies, and knowing the difference is exam-relevant:
      </p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Augment</strong> — insert Claude to assist or speed up{" "}
          <em>existing</em> steps (e.g., draft the first version, summarize inputs). Low
          disruption, fast value.
        </li>
        <li>
          <strong>Redesign</strong> — rethink the <em>whole</em> process around what AI now
          makes possible. Higher effort, potentially bigger gains.
        </li>
      </ul>

      <Mermaid
        caption="Two ways to bring Claude into a workflow"
        chart={`flowchart LR
  W[Existing workflow] --> A{Integration strategy}
  A -->|Augment| Aug[Add Claude to assist existing steps<br/>low disruption, fast value]
  A -->|Redesign| Red[Rethink the process end-to-end<br/>higher effort, bigger gains]`}
      />

      <h2 id="solution-design">Solution design &amp; iteration</h2>
      <p>
        A solution design is a <strong>hypothesis</strong>, not a finished truth. The strong
        approach is a loop: draft a design, find gaps and edge cases, refine, and validate
        cheaply before committing. Claude supports every stage of this loop.
      </p>

      <Mermaid
        caption="The analyze → design → iterate → integrate loop"
        chart={`flowchart TD
  R[Analyze requirements & use cases] --> D[Design a solution]
  D --> P[Prototype / test]
  P --> V{Meets requirements?}
  V -- No --> I[Iterate: refine design]
  I --> P
  V -- Yes --> N[Integrate into the workflow]
  N --> M[Monitor & optimize]`}
      />

      <h2 id="human-checkpoints">Keeping humans in the loop</h2>
      <p>
        Integration is not the same as full automation. Keep human checkpoints where stakes,
        risk, or data sensitivity demand them — for example, final approval before
        publishing, or fact-checking AI-drafted claims (Domain 2). A phased rollout lets you
        expand automation only as trust is earned.
      </p>

      <Callout type="important" title="Scope awareness: know when to escalate">
        Associates translate business needs into effective Claude usage. Building{" "}
        <strong>enterprise-scale integrations, production API/agentic systems, or ML
        training</strong> is out of scope — capture the requirements and{" "}
        <strong>escalate</strong> to Claude Architects/Developers.
      </Callout>

      <h2 id="stakeholders">Communicating value &amp; limitations</h2>
      <p>
        Stakeholders make better decisions with honest information. A strong brief pairs{" "}
        <strong>concrete benefits</strong> with <strong>honest limitations</strong>, a clear{" "}
        <strong>oversight model</strong>, and a <strong>phased plan</strong>. Overpromising
        “zero errors, fully unattended” destroys trust the first time reality disagrees.
      </p>

      <h2 id="workflow">Workflow: from problem to integrated solution</h2>
      <ol className="list-decimal space-y-1 pl-6">
        <li>Analyze the current workflow, requirements, and data flows.</li>
        <li>Identify high-value, low-risk use cases.</li>
        <li>Choose augment vs. redesign.</li>
        <li>Design, prototype, and iterate with feedback.</li>
        <li>Keep human checkpoints; plan a phased rollout.</li>
        <li>Communicate value and limitations to stakeholders.</li>
        <li>Escalate deep technical build-out when needed.</li>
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
          <p className="text-sm">Analyze before building.</p>
          <CodeBlock
            language="text"
            filename="analyze.txt"
            code={`Prompt: "Here are the 8 steps of our invoice approval.
For each step: rate effort and repetitiveness, flag sensitive
data, and suggest where Claude could help. Don't redesign yet."`}
          />
        </TabsContent>
        <TabsContent value="intermediate">
          <p className="text-sm">Iterating a design from requirements.</p>
          <CodeBlock
            language="text"
            filename="design-loop.txt"
            code={`1) "Draft requirements for an AI-assisted FAQ updater:
    goals, inputs, outputs, constraints, success criteria."
2) "Propose a design meeting those requirements."
3) "List 3 edge cases this design misses."
4) "Revise the design to handle them." (iteration 2)
5) "Describe a small test to validate before rollout."`}
          />
        </TabsContent>
        <TabsContent value="production">
          <p className="text-sm">A phased integration plan with checkpoints.</p>
          <CodeBlock
            language="text"
            filename="rollout-plan.md"
            code={`Phase 1 (augment): Claude drafts replies; agents review 100%.
Phase 2: auto-send low-risk categories; humans spot-check 20%.
Phase 3: expand categories as accuracy is proven.
Always: fact-check policy claims; escalate edge cases to humans.
Out of scope: custom API/agent build -> escalate to Developers.`}
          />
          <Callout type="note" title="Why phased">
            Phasing expands automation only as trust is earned and keeps human review where
            risk is highest — the responsible way to integrate.
          </Callout>
        </TabsContent>
        <TabsContent value="wrong">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <p className="mb-2 text-sm font-semibold text-destructive">Incorrect</p>
              <CodeBlock
                language="text"
                code={`We told leadership Claude will fully
automate compliance reviews with zero
errors, starting Monday, no humans needed.`}
              />
              <p className="text-sm text-muted-foreground">
                Overpromises, removes oversight on a high-risk process.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="mb-2 text-sm font-semibold text-emerald-600">Correct</p>
              <CodeBlock
                language="text"
                code={`Claude drafts and speeds up reviews;
experts approve all high-risk cases.
We phase in automation as accuracy is
proven, and share benefits + limits openly.`}
              />
              <p className="text-sm text-muted-foreground">
                Augments with checkpoints, honest communication, phased rollout.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <h2 id="best-practices">Best practices, mistakes &amp; anti-patterns</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Callout type="remember" title="Best practices">
          <ul className="list-disc pl-4">
            <li>Understand the problem before proposing a solution.</li>
            <li>Target repetitive, high-effort, low-sensitivity steps first.</li>
            <li>Iterate designs with real feedback and edge cases.</li>
            <li>Keep human checkpoints; roll out in phases.</li>
            <li>Communicate benefits <em>and</em> limitations honestly.</li>
          </ul>
        </Callout>
        <Callout type="mistake" title="Common mistakes & anti-patterns">
          <ul className="list-disc pl-4">
            <li>Deploying before defining requirements.</li>
            <li>Bolting AI onto a broken process.</li>
            <li>Promising full automation with zero errors.</li>
            <li>Removing human review from high-stakes steps.</li>
            <li>Trying to build enterprise/agentic systems out of scope.</li>
          </ul>
        </Callout>
      </div>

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
              <td className="py-2 pr-4">“Integration means full automation.”</td>
              <td className="py-2">Often augmentation with human checkpoints is the goal.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Design is one-and-done.”</td>
              <td className="py-2">Design is iterative; refine with feedback and testing.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Hide limitations to get buy-in.”</td>
              <td className="py-2">Honest limits build durable trust.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Associates build the production systems.”</td>
              <td className="py-2">Escalate deep technical build-out to Architects/Developers.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="interview-questions">Common interview / discussion questions</h2>
      <Callout type="interview" title="Practice explaining these aloud">
        <ul className="list-disc pl-4">
          <li>How do you decide between augmenting and redesigning a workflow?</li>
          <li>Walk through your analyze → design → iterate → integrate loop.</li>
          <li>Where do you keep humans in the loop, and why?</li>
          <li>How do you communicate an AI rollout to non-technical stakeholders?</li>
          <li>What signals tell you to escalate to Architects/Developers?</li>
        </ul>
      </Callout>
    </div>
  );
}
