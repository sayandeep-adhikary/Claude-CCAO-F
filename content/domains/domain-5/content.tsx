import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { Mermaid } from "@/components/mermaid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Domain5Content() {
  return (
    <div className="lesson-content space-y-4">
      <h2 id="overview">Overview</h2>
      <p>
        <strong>Configuration and Knowledge Management</strong> is about making Claude behave{" "}
        <em>consistently</em> and answer from <em>your</em> facts. You do this with{" "}
        <strong>Projects</strong> — bundling durable <strong>custom instructions</strong>{" "}
        with <strong>knowledge sources</strong> (uploaded files and connectors), then keeping
        that configuration current as reality changes.
      </p>
      <p>This domain is <strong>12% of the exam</strong>.</p>

      <Callout type="exam-tip" title="One idea unlocks this domain">
        Configuration ≠ training. Adding instructions and knowledge <strong>does not
        retrain the model</strong> — it gives Claude durable guidance and reference material
        to use. And because facts change, configurations must be{" "}
        <strong>maintained</strong>, not set-and-forget.
      </Callout>

      <h2 id="why-it-exists">Why it exists</h2>
      <p>
        Pasting the same context into every new chat is slow, error-prone, and drifts over
        time. Different teammates phrase things differently, sources go stale, and answers
        become inconsistent. Projects exist so a team can define behavior and reference
        material <em>once</em>, share it, and keep it accurate.
      </p>

      <h2 id="projects">Deep explanation: Projects, instructions &amp; knowledge</h2>
      <p>A Project has two configuration levers:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          <strong>Custom instructions</strong> — durable, always-on rules that shape every
          chat in the Project: role, audience, tone/language, formatting standards, and hard
          do/don&apos;t rules.
        </li>
        <li>
          <strong>Knowledge sources</strong> — reference material that grounds answers:{" "}
          <em>uploaded files</em> (policies, templates, FAQs) and <em>connectors</em> that
          link external systems (e.g., Google Drive, Gmail).
        </li>
      </ul>

      <Mermaid
        caption="How a Project assembles context for every chat inside it"
        chart={`flowchart TD
  subgraph Project
    CI[Custom instructions<br/>durable rules]
    KS[Knowledge sources<br/>files + connectors]
  end
  CI --> C[Chat in the Project]
  KS --> C
  U[User prompt] --> C
  C --> O[Consistent, grounded response]`}
      />

      <h2 id="effective-instructions">Writing effective system-level instructions</h2>
      <p>
        Instructions are the DNA of a Project&apos;s behavior. The best ones are{" "}
        <strong>specific</strong>, <strong>consistent</strong>, and{" "}
        <strong>durable</strong>.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Include</th>
              <th className="py-2">Example</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4 font-medium">Role &amp; audience</td>
              <td className="py-2">“Internal IT assistant for employees.”</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Tone &amp; language</td>
              <td className="py-2">“Friendly, UK English, plain words.”</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Format standards</td>
              <td className="py-2">“Step-by-step; link the official KB article.”</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Hard rules</td>
              <td className="py-2">“Never share admin credentials.”</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="mistake" title="Avoid contradictions">
        Two rules that fight each other (“be very brief” + “always give long, detailed
        answers”) produce unpredictable output. Part of maintenance is auditing instructions
        for conflicts and removing them.
      </Callout>

      <h2 id="connectors">Managing knowledge &amp; connectors</h2>
      <p>
        Upload the <strong>current, authoritative</strong> sources — not outdated drafts or
        irrelevant files. Connectors are powerful because they pull in live external data,
        but they raise <strong>privacy and access</strong> questions: what data is in there,
        is any of it regulated, and who gains access through the Project? Check this{" "}
        <em>before</em> connecting (this is where Domain 5 meets Domain 6).
      </p>

      <Mermaid
        caption="Decision flow before connecting an external data source"
        chart={`flowchart TD
  A[Candidate data source] --> B{Contains regulated / private data?}
  B -- Yes --> C{Can access be scoped / data redacted?}
  C -- No --> D[Do not connect]
  C -- Yes --> E[Connect scoped/redacted subset per policy]
  B -- No --> F[Connect and use as knowledge]`}
      />

      <h2 id="maintenance">Maintaining configurations over time</h2>
      <p>
        Policies change, prices change, templates evolve. A Project is only as accurate as
        its knowledge. Treat configuration like a living asset: review it on a schedule and
        update instructions and sources whenever the underlying facts move.
      </p>

      <Callout type="remember" title="The maintenance loop: Review → Update → Verify">
        Periodically <strong>review</strong> instructions and sources, <strong>update</strong>{" "}
        anything stale, and <strong>verify</strong> that answers now reflect the current
        source of truth.
      </Callout>

      <h2 id="workflow">Workflow: configure and maintain a Project</h2>
      <ol className="list-decimal space-y-1 pl-6">
        <li>Define durable custom instructions (role, tone, format, hard rules).</li>
        <li>Add current, authoritative knowledge sources.</li>
        <li>Vet any connectors for data sensitivity and access.</li>
        <li>Test with varied prompts; fix inconsistencies and conflicts.</li>
        <li>Schedule reviews; update when facts/policies change.</li>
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
          <p className="text-sm">A durable instruction set.</p>
          <CodeBlock
            language="text"
            filename="instructions.txt"
            code={`Role: Brand copy assistant. Audience: prospects.
Language: UK English. Tone: friendly, concise.
Rules: Never promise refunds. Posts under 100 words.
Format: one hook + one CTA.`}
          />
        </TabsContent>
        <TabsContent value="intermediate">
          <p className="text-sm">Grounding with a knowledge source + refresh.</p>
          <CodeBlock
            language="text"
            filename="grounding.txt"
            code={`Knowledge: refund_policy_v4.pdf (current)
Q: "What's our refund window?" -> Claude cites 14 days from v4.
Policy changes to 21 days:
-> upload refund_policy_v5.pdf, remove v4
-> re-ask; answer now says 21 days.`}
          />
        </TabsContent>
        <TabsContent value="production">
          <p className="text-sm">A maintainable team Project charter.</p>
          <CodeBlock
            language="text"
            filename="project-charter.md"
            code={`Project: Customer Support Assistant
Owner: Support Lead (reviews monthly)
Instructions: brand voice, escalation rules, no legal advice
Knowledge: current_policies/, macros/, product_faq.pdf
Connectors: Drive folder "support-knowledge" (scoped, no PII)
Review cadence: 1st of each month; update on any policy change`}
          />
          <Callout type="note" title="Why an owner and cadence">
            Assigning an owner and a review cadence is what keeps knowledge current and
            prevents the slow drift into stale, contradictory answers.
          </Callout>
        </TabsContent>
        <TabsContent value="wrong">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <p className="mb-2 text-sm font-semibold text-destructive">Incorrect</p>
              <CodeBlock
                language="text"
                code={`Instructions: "Be helpful."
Knowledge: a 3-year-old draft policy.
Connector: entire company Gmail, shared to all.
Never reviewed again.`}
              />
              <p className="text-sm text-muted-foreground">
                Vague rules, stale source, over-broad connector, no maintenance.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="mb-2 text-sm font-semibold text-emerald-600">Correct</p>
              <CodeBlock
                language="text"
                code={`Specific role/tone/format + hard rules.
Current authoritative policy docs.
Scoped, PII-free knowledge connector.
Monthly review by a named owner.`}
              />
              <p className="text-sm text-muted-foreground">
                Specific, current, scoped, and maintained.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <h2 id="best-practices">Best practices, mistakes &amp; anti-patterns</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Callout type="remember" title="Best practices">
          <ul className="list-disc pl-4">
            <li>Write specific, consistent, durable instructions.</li>
            <li>Ground with current, authoritative knowledge sources.</li>
            <li>Vet connectors for data sensitivity and access scope.</li>
            <li>Assign an owner and a review cadence.</li>
            <li>Update knowledge whenever facts/policies change.</li>
          </ul>
        </Callout>
        <Callout type="mistake" title="Common mistakes & anti-patterns">
          <ul className="list-disc pl-4">
            <li>Vague or contradictory instructions.</li>
            <li>Grounding on outdated or irrelevant documents.</li>
            <li>Connecting over-broad or regulated data to shared Projects.</li>
            <li>Assuming configuration retrains the model.</li>
            <li>Set-and-forget: never reviewing the configuration.</li>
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
              <td className="py-2 pr-4">“Uploading knowledge trains Claude.”</td>
              <td className="py-2">It grounds answers; it does not change model weights.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Configure once, done forever.”</td>
              <td className="py-2">Knowledge and rules must be maintained and updated.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“More documents = better.”</td>
              <td className="py-2">Current, authoritative, relevant sources beat volume.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Connectors are always safe to add.”</td>
              <td className="py-2">Check data sensitivity and access first.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="interview-questions">Common interview / discussion questions</h2>
      <Callout type="interview" title="Practice explaining these aloud">
        <ul className="list-disc pl-4">
          <li>What goes in custom instructions vs. a per-message prompt?</li>
          <li>Does adding knowledge sources retrain the model? Explain.</li>
          <li>How do you keep a Project&apos;s answers accurate over time?</li>
          <li>What do you check before connecting Gmail or Drive?</li>
          <li>How do you fix a Project giving outdated or inconsistent answers?</li>
        </ul>
      </Callout>
    </div>
  );
}
