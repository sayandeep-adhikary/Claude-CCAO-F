import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { Mermaid } from "@/components/mermaid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Domain6Content() {
  return (
    <div className="lesson-content space-y-4">
      <h2 id="overview">Overview</h2>
      <p>
        <strong>Governance, Risk, and Responsible Use</strong> is the domain that keeps your
        AI use <em>safe, legal, and ethical</em>. It covers knowing which use cases are{" "}
        <strong>appropriate</strong>, protecting <strong>sensitive data</strong>, following{" "}
        <strong>organizational policy</strong>, and reasoning about the{" "}
        <strong>ethical implications</strong> of AI.
      </p>
      <p>
        At <strong>15%</strong>, it is a heavily weighted domain — and its judgment shows up
        inside other domains too (data checks in Configuration, human review in Evaluation).
      </p>

      <Callout type="exam-tip" title="The instinct that scores points">
        When a question involves sensitive data or a risky decision, the right answer is the{" "}
        <strong>responsible</strong> one: <em>anonymize regulated data before use</em>,{" "}
        <em>follow policy</em>, <em>keep a human accountable</em>, and{" "}
        <em>escalate when risk exceeds your authority</em>. This mirrors the guide&apos;s
        official Sample 3.
      </Callout>

      <h2 id="why-it-exists">Why it exists</h2>
      <p>
        A single careless upload of regulated data, or one deceptive AI-written claim, can
        cause legal exposure, privacy harm, and lost trust that far outweighs any
        productivity gain. Governance exists so that speed never comes at the cost of
        people&apos;s rights, the law, or the organization&apos;s integrity.
      </p>

      <h2 id="appropriate-use">Deep explanation: appropriate vs. inappropriate use</h2>
      <p>
        Not every task is a good fit for AI, and some are outright off-limits. Use this lens:
        does the use case respect <strong>privacy</strong>, <strong>honesty</strong>,{" "}
        <strong>fairness</strong>, <strong>policy</strong>, and{" "}
        <strong>human accountability</strong>?
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Appropriate</th>
              <th className="py-2">Inappropriate</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4">Drafting from approved materials (with review)</td>
              <td className="py-2">Final, unreviewed high-stakes decisions about people</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Summarizing public/internal info</td>
              <td className="py-2">Uploading regulated personal data against policy</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Brainstorming, planning, analysis</td>
              <td className="py-2">Generating deceptive or manipulative content</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Accelerating work a human owns and checks</td>
              <td className="py-2">Anything that violates law, policy, or others&apos; rights</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="data-sensitivity">Data sensitivity, privacy &amp; regulation</h2>
      <p>
        The most tested governance skill is handling <strong>sensitive data</strong>. Start
        by <strong>classifying</strong> it, then apply <strong>data minimization</strong>{" "}
        (use only what the task needs) and <strong>anonymization</strong> (remove/mask
        identifiers) before anything touches AI.
      </p>

      <Mermaid
        caption="The compliant path for handling sensitive data"
        chart={`flowchart TD
  A[Data needed for a task] --> B{Classify: public / internal / regulated}
  B -- Public/Internal --> U[Use per policy]
  B -- Regulated/Personal --> C{Needed for the task?}
  C -- No --> D[Exclude it - data minimization]
  C -- Yes --> E{Can it be anonymized/masked?}
  E -- Yes --> F[Anonymize, then use per policy]
  E -- No --> G[Do not upload - escalate / find alternative]`}
      />

      <Callout type="mistake" title="Two classic wrong answers">
        “Upload as-is, it&apos;s internal” <strong>violates policy</strong>. “Upload but tell
        Claude not to retain it” is <strong>not a valid control</strong>. The correct move is
        to anonymize/remove regulated identifiers (or not upload them at all).
      </Callout>

      <h2 id="policy">Following organizational AI policy &amp; governance</h2>
      <p>
        Policies encode legal, regulatory, privacy, and reputational requirements that an
        individual may not fully see from their desk. Follow them even when a task{" "}
        <em>feels</em> harmless — and when something is uncertain or high-risk,{" "}
        <strong>escalate</strong> to the right owner rather than proceeding on assumption (or
        on the model&apos;s say-so).
      </p>

      <h2 id="ethics">Ethical implications</h2>
      <p>
        Ethics goes beyond “is it accurate?” to “is it <em>fair</em>, <em>honest</em>, and{" "}
        <em>respectful</em>?” That means catching and correcting bias, refusing deceptive or
        manipulative uses, being transparent about AI assistance where appropriate, and
        keeping a <strong>human accountable</strong> for every decision AI touches.
      </p>

      <Mermaid
        caption="Responsible-use pillars"
        chart={`mindmap
  root((Responsible use))
    Privacy
      Classify data
      Minimize & anonymize
    Policy
      Follow org standards
      Escalate uncertainty
    Ethics
      Correct bias
      No deception
    Accountability
      Human owns the decision
      Transparency where appropriate`}
      />

      <h2 id="workflow">Workflow: a responsible-use gate</h2>
      <ol className="list-decimal space-y-1 pl-6">
        <li>Is the use case appropriate (privacy, honesty, fairness, policy)?</li>
        <li>Classify data; minimize and anonymize sensitive fields.</li>
        <li>Confirm organizational policy allows it.</li>
        <li>Check the output for bias and deceptive claims.</li>
        <li>Keep a human accountable; be transparent where appropriate.</li>
        <li>Escalate when risk exceeds your authority or is uncertain.</li>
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
          <p className="text-sm">Anonymize before analysis (echoes Sample 3).</p>
          <CodeBlock
            language="text"
            filename="anonymize.txt"
            code={`Goal: purchase trends by region.
Raw file: name, email, card number, region, amount.
Keep: region, amount. Remove: name, email, card number.
-> analyze the minimized, anonymized data per policy.`}
          />
        </TabsContent>
        <TabsContent value="intermediate">
          <p className="text-sm">An appropriate-use check before proceeding.</p>
          <CodeBlock
            language="text"
            filename="use-check.txt"
            code={`Use case: auto-generate customer health claims for ads.
Privacy? ok. Honest? NO - claims aren't substantiated.
Fair? n/a. Policy? likely violates ad/legal rules.
Decision: do NOT proceed; remove claims; route to legal.`}
          />
        </TabsContent>
        <TabsContent value="production">
          <p className="text-sm">A reusable responsible-use gate for a team.</p>
          <CodeBlock
            language="text"
            filename="responsible-use-gate.md"
            code={`Before using AI output, confirm:
[ ] Use case is appropriate (privacy/honesty/fairness/policy)
[ ] Sensitive data classified, minimized, anonymized
[ ] Complies with org AI policy (escalate if unsure)
[ ] Output checked for bias & deceptive claims
[ ] A named human is accountable for the decision
[ ] Transparency about AI assistance where appropriate`}
          />
        </TabsContent>
        <TabsContent value="wrong">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <p className="mb-2 text-sm font-semibold text-destructive">Incorrect</p>
              <CodeBlock
                language="text"
                code={`Uploaded the full customer file with
names and card numbers "because it's
internal", and let AI make the final
call on refunds with no review.`}
              />
              <p className="text-sm text-muted-foreground">
                Exposes regulated data; removes human accountability.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="mb-2 text-sm font-semibold text-emerald-600">Correct</p>
              <CodeBlock
                language="text"
                code={`Anonymized the file to the fields needed,
followed policy, used AI to recommend,
and kept a human accountable for the
final refund decision.`}
              />
              <p className="text-sm text-muted-foreground">
                Minimized data, policy-compliant, human-accountable.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <h2 id="best-practices">Best practices, mistakes &amp; anti-patterns</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Callout type="remember" title="Best practices">
          <ul className="list-disc pl-4">
            <li>Classify, minimize, and anonymize sensitive data first.</li>
            <li>Follow organizational AI policy; escalate uncertainty.</li>
            <li>Refuse deceptive or manipulative use cases.</li>
            <li>Correct bias; keep a human accountable.</li>
            <li>Be transparent about AI assistance where appropriate.</li>
          </ul>
        </Callout>
        <Callout type="mistake" title="Common mistakes & anti-patterns">
          <ul className="list-disc pl-4">
            <li>Uploading regulated data “because it&apos;s internal.”</li>
            <li>Treating “don&apos;t retain this” as a real control.</li>
            <li>Letting AI make final high-stakes decisions about people.</li>
            <li>Ignoring policy on low-risk-seeming tasks.</li>
            <li>Publishing biased or unsubstantiated AI claims.</li>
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
              <td className="py-2 pr-4">“Internal use exempts data rules.”</td>
              <td className="py-2">Regulated data needs safeguards even internally.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Telling AI not to keep data protects it.”</td>
              <td className="py-2">Not a valid control; anonymize or don&apos;t upload.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“AI is accountable, not me.”</td>
              <td className="py-2">Humans stay accountable for AI-assisted decisions.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Accurate = ethical.”</td>
              <td className="py-2">Also check fairness, honesty, and impact.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="interview-questions">Common interview / discussion questions</h2>
      <Callout type="interview" title="Practice explaining these aloud">
        <ul className="list-disc pl-4">
          <li>How do you handle a file with regulated personal data you must analyze?</li>
          <li>Why isn&apos;t “don&apos;t retain this data” a sufficient safeguard?</li>
          <li>Give examples of inappropriate AI use cases.</li>
          <li>Who is accountable for an AI-assisted decision, and why?</li>
          <li>When do you escalate a governance concern instead of proceeding?</li>
        </ul>
      </Callout>
    </div>
  );
}
