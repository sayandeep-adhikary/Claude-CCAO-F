import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { Mermaid } from "@/components/mermaid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Domain1Content() {
  return (
    <div className="lesson-content space-y-4">
      <h2 id="overview">Overview</h2>
      <p>
        <strong>Prompting and Task Execution</strong> is the foundation of everything you
        do with Claude. A <em>prompt</em> is simply the instruction and information you
        give the model. Getting a great result is rarely about a magic phrase — it is
        about giving Claude the right <strong>role</strong>, <strong>task</strong>,{" "}
        <strong>context</strong>, <strong>constraints</strong>, and{" "}
        <strong>output format</strong>, then <strong>iterating</strong> until the output
        meets your standard.
      </p>
      <p>
        Think of Claude as an extremely capable, fast new colleague who has no memory of
        your company and cannot read your mind. The clearer your brief, the better the
        work you get back. This domain is <strong>14%</strong> of the exam.
      </p>

      <Callout type="exam-tip" title="What this domain tests">
        You will be asked to choose the <em>best</em> prompt or approach for a given
        business task. The correct answer almost always adds clarity — audience, task,
        constraints, and format — rather than being clever or terse.
      </Callout>

      <h2 id="why-it-exists">Why it exists</h2>
      <p>
        Large language models generate the most likely continuation of your text based on
        patterns learned during training. If your instruction is ambiguous, the “most
        likely” answer is a <strong>generic</strong> one — because that fits the widest
        range of interpretations. Prompting exists to remove ambiguity so the model’s
        probability mass lands on the answer <em>you</em> actually want.
      </p>
      <p>
        Real-world motivation: an operations lead who writes vague prompts gets bland,
        unusable drafts and concludes “AI doesn’t work for us.” A colleague who structures
        prompts gets first drafts that are 80% done. Same model — the difference is the
        brief.
      </p>

      <h2 id="anatomy-of-a-prompt">Deep explanation: the anatomy of a prompt</h2>
      <p>
        A reliable prompt is built from a small number of building blocks. You do not need
        all of them every time, but naming them helps you diagnose a weak result.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Component</th>
              <th className="py-2 pr-4">What it does</th>
              <th className="py-2">Example</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4 font-medium">Role / persona</td>
              <td className="py-2 pr-4">Primes perspective, tone, expertise</td>
              <td className="py-2">“You are a compliance analyst.”</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Task / instruction</td>
              <td className="py-2 pr-4">The single clear thing to do</td>
              <td className="py-2">“Summarize this policy.”</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Context / input</td>
              <td className="py-2 pr-4">The data to work from</td>
              <td className="py-2">“Here is the policy text: …”</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Examples</td>
              <td className="py-2 pr-4">Demonstrate the desired pattern</td>
              <td className="py-2">“Format like this sample: …”</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Constraints</td>
              <td className="py-2 pr-4">Length, tone, must-include/avoid</td>
              <td className="py-2">“Under 150 words, plain English.”</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Output format</td>
              <td className="py-2 pr-4">Structure the result</td>
              <td className="py-2">“Return a 3-column table.”</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Callout type="remember" title="The R-T-C-F memory hook">
        <strong>R</strong>ole → <strong>T</strong>ask → <strong>C</strong>ontext →{" "}
        <strong>F</strong>ormat. If a result disappoints, check which of R-T-C-F you left
        out.
      </Callout>

      <h2 id="internal-architecture">Internal architecture: how a prompt becomes output</h2>
      <p>
        You do not need model-engineering knowledge for this exam, but a simple mental
        model helps you predict behaviour. Your prompt is tokenized, combined with any
        system instructions and conversation history, and the model predicts the response
        one token at a time.
      </p>

      <Mermaid
        caption="How your prompt is processed into a response"
        chart={`flowchart LR
  A[Your prompt] --> B[System instructions + context/history]
  B --> C[Tokenized input]
  C --> D[Model predicts response tokens]
  D --> E[Formatted output]
  E --> F{Good enough?}
  F -- No --> G[Refine prompt / give feedback]
  G --> B
  F -- Yes --> H[Use the output]`}
      />

      <p>
        The loop at the bottom is the most important part of this domain:{" "}
        <strong>prompting is iterative</strong>. Your first prompt is a hypothesis; the
        output is evidence; your refinement is the next experiment.
      </p>

      <h2 id="components">Core techniques (components of the skill)</h2>

      <h3 id="role-prompting">1. Role prompting</h3>
      <p>
        Assign a persona to activate the right tone and domain framing. “You are a CFO”
        changes vocabulary, priorities (risk, cash flow), and structure compared to a
        generic request.
      </p>

      <h3 id="zero-vs-few-shot">2. Zero-shot vs. few-shot</h3>
      <p>
        <strong>Zero-shot</strong> gives instructions with no examples. <strong>Few-shot</strong>{" "}
        includes one or more example input→output pairs so Claude can copy the pattern —
        ideal when the format is specific or unusual.
      </p>

      <CodeBlock
        language="text"
        filename="few-shot-example.txt"
        code={`Classify each ticket as Billing, Technical, or Account.

Example:
Ticket: "My card was charged twice." -> Billing
Ticket: "The app crashes on login." -> Technical

Now classify:
Ticket: "I can't reset my password." -> ?`}
      />

      <h3 id="decomposition">3. Task decomposition</h3>
      <p>
        Break a big, ambiguous task into ordered sub-tasks. Each step produces a checkable
        result and feeds the next, which improves accuracy and makes errors easy to
        localize.
      </p>

      <Mermaid
        caption="Decomposing a document deliverable into validated stages"
        chart={`flowchart TD
  A[Raw notes] --> B[Step 1: Extract & group requirements]
  B --> C[Step 2: Draft section outline]
  C --> D[Step 3: Expand each section]
  D --> E[Step 4: Review for gaps & contradictions]
  E --> F[Final document]`}
      />

      <h3 id="iteration">4. Iteration</h3>
      <p>
        Refine in the same conversation with targeted feedback (“warmer tone, cut the
        jargon, keep the numbers”). This preserves context and is far faster than starting
        over.
      </p>

      <h2 id="workflow">Workflow: from request to finished output</h2>
      <ol className="list-decimal space-y-1 pl-6">
        <li>Clarify the goal and audience.</li>
        <li>Draft a structured prompt (R-T-C-F).</li>
        <li>Decompose if the task is complex.</li>
        <li>Generate a first output.</li>
        <li>Evaluate against your goal and constraints.</li>
        <li>Iterate with specific feedback until it passes.</li>
      </ol>

      <h2 id="strategy-by-task-type">Adapting strategy by task type</h2>
      <Mermaid
        caption="Decision guide: match prompting strategy to task type"
        chart={`flowchart TD
  Start{What kind of task?} --> BR[Brainstorming]
  Start --> AN[Analysis]
  Start --> RE[Research]
  Start --> DR[Drafting]
  BR --> BRt[Ask for many distinct options,<br/>vary tone/angle, then converge]
  AN --> ANt[Name dimensions,<br/>require justification, structured format]
  RE --> REt[Ground in sources,<br/>balanced coverage, flag uncertainty]
  DR --> DRt[Set audience/tone/length/format,<br/>then iterate on the draft]`}
      />

      <h2 id="examples">Examples</h2>
      <Tabs defaultValue="simple" className="my-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="simple">Simple</TabsTrigger>
          <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
          <TabsTrigger value="production">Production</TabsTrigger>
          <TabsTrigger value="wrong">Incorrect vs Correct</TabsTrigger>
        </TabsList>
        <TabsContent value="simple">
          <p className="text-sm">A single-step drafting task with clear constraints.</p>
          <CodeBlock
            language="text"
            filename="simple.txt"
            code={`You are a friendly support agent. Write a 3-sentence reply
apologizing for a delayed shipment and offering a 10% discount
code (SORRY10). Warm, concise, no jargon.`}
          />
        </TabsContent>
        <TabsContent value="intermediate">
          <p className="text-sm">Analysis with named dimensions and required justification.</p>
          <CodeBlock
            language="text"
            filename="intermediate.txt"
            code={`You are a procurement analyst. Compare Vendor A and Vendor B
across price, support SLA, and integration effort.
For each dimension: state which is stronger and why.
End with a recommendation and list any assumptions.
Format: one table + a 2-sentence recommendation.`}
          />
        </TabsContent>
        <TabsContent value="production">
          <p className="text-sm">
            A repeatable, schema-constrained task suitable for a standardized workflow.
          </p>
          <CodeBlock
            language="text"
            filename="production.txt"
            code={`You are a support triage assistant.
For each customer message, return ONLY this structure:

Category: <Billing | Technical | Account>
Priority: <Low | Medium | High>
Suggested reply: <2 sentences>

Message: "{{message}}"`}
          />
          <Callout type="note" title="Why the fixed schema">
            A strict output schema makes results consistent and machine-parseable, so the
            same prompt can power a whole triage queue reliably.
          </Callout>
        </TabsContent>
        <TabsContent value="wrong">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <p className="mb-2 text-sm font-semibold text-destructive">Incorrect</p>
              <CodeBlock language="text" code={`Write something about our new feature.`} />
              <p className="text-sm text-muted-foreground">
                No audience, goal, length, or format → generic marketing fluff.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="mb-2 text-sm font-semibold text-emerald-600">Correct</p>
              <CodeBlock
                language="text"
                code={`You are a product marketer. Write a 90-word LinkedIn
post for existing customers announcing our new
one-click export. Benefit-led, one CTA: "Try it now".`}
              />
              <p className="text-sm text-muted-foreground">
                Role, audience, length, angle, and CTA → usable draft.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <h2 id="best-practices">Best practices, mistakes & anti-patterns</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Callout type="remember" title="Best practices">
          <ul className="list-disc pl-4">
            <li>State the audience and desired format explicitly.</li>
            <li>Give examples when the format is specific.</li>
            <li>Decompose complex tasks into ordered steps.</li>
            <li>Iterate with targeted feedback in the same chat.</li>
            <li>Tell Claude what to preserve verbatim (figures, names).</li>
          </ul>
        </Callout>
        <Callout type="mistake" title="Common mistakes & anti-patterns">
          <ul className="list-disc pl-4">
            <li>Vague one-liners that force Claude to guess.</li>
            <li>Cramming several unrelated tasks into one prompt.</li>
            <li>Restarting the chat instead of iterating.</li>
            <li>Describing format vaguely instead of giving a template.</li>
            <li>Using a brainstorming prompt shape for an analysis task.</li>
          </ul>
        </Callout>
      </div>

      <Callout type="exam-tip" title="Cost & performance angle">
        Clear prompts reduce back-and-forth, so you spend fewer messages (and tokens) to
        reach a good result. Decomposition also lets you use a cheaper/faster model for
        simple sub-steps — a theme revisited in Domain 3.
      </Callout>

      <h2 id="troubleshooting">Troubleshooting frequently misunderstood points</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Symptom</th>
              <th className="py-2">Likely fix</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4">Output too generic</td>
              <td className="py-2">Add audience, goal, and constraints (R-T-C-F).</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Format keeps varying</td>
              <td className="py-2">Provide an explicit template or schema.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Key details dropped</td>
              <td className="py-2">Instruct which items to preserve verbatim.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Shallow analysis</td>
              <td className="py-2">Name dimensions and require justification.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Task half-done</td>
              <td className="py-2">Decompose into ordered steps; do them in sequence.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="interview-questions">Common interview / discussion questions</h2>
      <Callout type="interview" title="Practice explaining these aloud">
        <ul className="list-disc pl-4">
          <li>What makes a prompt “good,” and how do you diagnose a bad one?</li>
          <li>When would you use few-shot over zero-shot prompting?</li>
          <li>How does task decomposition improve reliability?</li>
          <li>How does prompting differ for brainstorming vs. analysis?</li>
          <li>Why is iterating usually better than restarting a conversation?</li>
        </ul>
      </Callout>
    </div>
  );
}
