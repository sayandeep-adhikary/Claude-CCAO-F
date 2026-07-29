import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { Mermaid } from "@/components/mermaid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Domain7Content() {
  return (
    <div className="lesson-content space-y-4">
      <h2 id="overview">Overview</h2>
      <p>
        <strong>Troubleshooting and Optimization</strong> is the domain that turns a
        frustrating result into a reliable one. When an output underperforms, you{" "}
        <strong>diagnose</strong> the specific failure, make a <strong>targeted change</strong>,
        and <strong>re-test</strong> — then keep improving workflows for efficiency and
        quality over time.
      </p>
      <p>
        At <strong>10%</strong>, it is the smallest domain, but it is the “glue” that reuses
        skills from every other domain as optimization levers.
      </p>

      <Callout type="exam-tip" title="The debugging instinct the exam wants">
        Don&apos;t “try harder” or switch vendors. <strong>Name the failure mode</strong>,{" "}
        change <em>one</em> thing that addresses it, and compare. Most “bad AI” is an{" "}
        <strong>under-specified prompt</strong> or an <strong>overloaded single step</strong>.
      </Callout>

      <h2 id="why-it-exists">Why it exists</h2>
      <p>
        AI results are rarely all-or-nothing. A prompt that gives a mediocre answer is
        usually one or two adjustments away from a great one. Without a troubleshooting
        method, people abandon useful tools or waste time flailing. This domain gives you a{" "}
        <em>repeatable</em> way to move from “it&apos;s not working” to “here&apos;s exactly
        why, and here&apos;s the fix.”
      </p>

      <h2 id="diagnose">Deep explanation: diagnose before you change</h2>
      <p>
        The first move is always diagnosis. Match the <strong>symptom</strong> to its most
        likely <strong>cause</strong>, then apply the corresponding fix.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Symptom</th>
              <th className="py-2 pr-4">Likely cause</th>
              <th className="py-2">Fix</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4">Generic / vague</td>
              <td className="py-2 pr-4">Under-specified prompt</td>
              <td className="py-2">Add audience, context, constraints, format</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Incomplete on a complex task</td>
              <td className="py-2 pr-4">Overloaded single step</td>
              <td className="py-2">Decompose into ordered, validated steps</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Inconsistent format</td>
              <td className="py-2 pr-4">No fixed structure</td>
              <td className="py-2">Provide a template/schema (+ few-shot)</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Confidently wrong facts</td>
              <td className="py-2 pr-4">Ungrounded task</td>
              <td className="py-2">Ground in sources + add verification</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Degrades in a long chat</td>
              <td className="py-2 pr-4">Context bloat / drift</td>
              <td className="py-2">Summarize &amp; restart, or persist in a Project</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Too slow / expensive</td>
              <td className="py-2 pr-4">Over-provisioned model</td>
              <td className="py-2">Right-size the model tier per step</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="method">The optimization loop</h2>
      <p>
        Troubleshooting and optimization are the same loop at different scales: observe,
        change one thing, measure, and keep what works.
      </p>

      <Mermaid
        caption="The diagnose → change one variable → measure loop"
        chart={`flowchart TD
  A[Observe the problem] --> B[Form a hypothesis about the cause]
  B --> C[Change ONE variable that addresses it]
  C --> D[Re-test on the same inputs]
  D --> E{Better?}
  E -- Yes --> F[Keep the change]
  E -- No --> G[Revert; try a different hypothesis]
  F --> H{Good enough?}
  G --> B
  H -- No --> B
  H -- Yes --> I[Done]`}
      />

      <Callout type="remember" title="One variable at a time">
        If you change five things at once and it improves, you don&apos;t know <em>why</em>.
        Isolating one variable turns guessing into learning.
      </Callout>

      <h2 id="levers">Optimization levers (borrowed from every domain)</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li><strong>Prompt clarity</strong> (D1): add role, context, constraints, format.</li>
        <li><strong>Decomposition</strong> (D1): split overloaded steps.</li>
        <li><strong>Verification &amp; grounding</strong> (D2/D5): sources + checkpoints.</li>
        <li><strong>Model right-sizing</strong> (D3): cheap/fast vs. capable per step.</li>
        <li><strong>Context management</strong> (D3): summarize, restart, or persist.</li>
        <li><strong>Configuration</strong> (D5): fix recurring issues at the instruction level.</li>
      </ul>

      <Mermaid
        caption="Troubleshooting reuses skills from the other domains"
        chart={`mindmap
  root((Optimize))
    Prompt
      Clarity
      Decompose
    Trust
      Ground in sources
      Verify
    Efficiency
      Right-size model
      Manage context
    Durability
      Fix in configuration
      Test the fix`}
      />

      <h2 id="workflow">Workflow: from broken to reliable</h2>
      <ol className="list-decimal space-y-1 pl-6">
        <li>Reproduce the problem and describe the exact failure.</li>
        <li>Hypothesize the most likely cause.</li>
        <li>Change one variable that targets that cause.</li>
        <li>Re-test on the same inputs; compare.</li>
        <li>Keep improvements; iterate for efficiency and quality.</li>
        <li>Make durable fixes in configuration where recurring.</li>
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
          <p className="text-sm">Targeted single-variable fix.</p>
          <CodeBlock
            language="text"
            filename="fix.txt"
            code={`Problem: summary drops the numbers.
Change ONE thing:
"Preserve every monetary figure and date verbatim."
Re-test -> figures retained. Keep the change.`}
          />
        </TabsContent>
        <TabsContent value="intermediate">
          <p className="text-sm">Decompose an unreliable complex step.</p>
          <CodeBlock
            language="text"
            filename="decompose.txt"
            code={`Before: "Write the full 3-page report." (incomplete)
After (decomposed & validated):
1) Extract key points  2) Approve outline
3) Expand each section  4) Review for gaps
Result: complete, consistent report.`}
          />
        </TabsContent>
        <TabsContent value="production">
          <p className="text-sm">An optimization log for a workflow.</p>
          <CodeBlock
            language="text"
            filename="optimization-log.md"
            code={`Baseline: 1 prompt, Opus, 8s, ~30% factual errors
Change 1: decompose triage step        -> completeness up
Change 2: Haiku for classify, Opus for synth -> 60% cheaper
Change 3: ground claims in policy KB    -> errors ~3%
Change 4: add verification checkpoint   -> errors <1%
Kept all; documented for the team.`}
          />
          <Callout type="note" title="Why log changes">
            An optimization log makes improvements reproducible and shows teammates which
            levers worked — the difference between tinkering and engineering.
          </Callout>
        </TabsContent>
        <TabsContent value="wrong">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <p className="mb-2 text-sm font-semibold text-destructive">Incorrect</p>
              <CodeBlock
                language="text"
                code={`It's not working, so I rewrote the whole
prompt, changed the model, added 5 rules,
and switched vendors — all at once. Now
it's different but I don't know why.`}
              />
              <p className="text-sm text-muted-foreground">
                Changed everything at once → no learning, no reproducibility.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="mb-2 text-sm font-semibold text-emerald-600">Correct</p>
              <CodeBlock
                language="text"
                code={`Named the failure (missing structure),
added an output template, re-tested.
Then right-sized the model. Each change
measured against the same inputs.`}
              />
              <p className="text-sm text-muted-foreground">
                One variable at a time, measured — reproducible improvement.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <h2 id="best-practices">Best practices, mistakes &amp; anti-patterns</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Callout type="remember" title="Best practices">
          <ul className="list-disc pl-4">
            <li>Diagnose the specific failure before changing anything.</li>
            <li>Change one variable at a time and measure.</li>
            <li>Decompose overloaded steps; right-size models.</li>
            <li>Ground fact-heavy steps and add verification.</li>
            <li>Make recurring fixes durable in configuration.</li>
          </ul>
        </Callout>
        <Callout type="mistake" title="Common mistakes & anti-patterns">
          <ul className="list-disc pl-4">
            <li>Changing many things at once.</li>
            <li>“Try harder” prompts with no concrete change.</li>
            <li>Switching vendors instead of fixing the prompt.</li>
            <li>Letting long chats drift instead of restarting.</li>
            <li>Over-provisioning the model for simple work.</li>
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
              <td className="py-2 pr-4">“Bad output = bad model.”</td>
              <td className="py-2">Usually an under-specified prompt or overloaded step.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Bigger model fixes everything.”</td>
              <td className="py-2">Right-sizing and structure often matter more.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Optimize once, done.”</td>
              <td className="py-2">It&apos;s a continuous measure-and-refine cycle.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Change lots at once to move faster.”</td>
              <td className="py-2">You lose the ability to learn what worked.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="interview-questions">Common interview / discussion questions</h2>
      <Callout type="interview" title="Practice explaining these aloud">
        <ul className="list-disc pl-4">
          <li>Walk through how you debug an underperforming prompt.</li>
          <li>Why change one variable at a time?</li>
          <li>How do you optimize a slow, expensive workflow?</li>
          <li>What causes long-chat degradation and how do you fix it?</li>
          <li>How do you make a recurring fix durable?</li>
        </ul>
      </Callout>
    </div>
  );
}
