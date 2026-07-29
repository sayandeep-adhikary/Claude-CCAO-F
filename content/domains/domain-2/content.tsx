import { Callout } from "@/components/callout";
import { CodeBlock } from "@/components/code-block";
import { Mermaid } from "@/components/mermaid";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Domain2Content() {
  return (
    <div className="lesson-content space-y-4">
      <h2 id="overview">Overview</h2>
      <p>
        <strong>Output Evaluation and Validation</strong> is about a single, career-defining
        habit: <em>never trust an output just because it reads well.</em> Claude is
        fluent, fast, and confident — but fluency is not the same as being correct. This
        domain teaches you to judge whether an output is <strong>accurate</strong>,{" "}
        <strong>complete</strong>, <strong>unbiased</strong>, and <strong>fit for its
        audience</strong>, and to decide when a human must review it before it is used.
      </p>
      <p>
        At <strong>21% of the exam</strong>, this is the <strong>largest domain</strong> —
        more than one in five questions. If you master only one domain deeply, make it this
        one.
      </p>

      <Callout type="exam-tip" title="The single most repeated exam pattern">
        When in doubt, the correct answer is almost always the{" "}
        <strong>verification-first, responsible</strong> option: check the claim against an
        authoritative source, escalate high-stakes work, and never rely on the model&apos;s
        self-reported confidence. All three official sample questions reward this instinct.
      </Callout>

      <h2 id="why-it-exists">Why it exists</h2>
      <p>
        Language models generate the <em>most probable</em> next words, not verified truth.
        That means they can produce a sentence that is grammatically perfect, tonally
        confident, and completely false. When a real business decision, a customer message,
        or a compliance filing rests on that output, an unverified error becomes{" "}
        <strong>your</strong> error. Evaluation exists to put a human quality gate between
        “the model said it” and “we acted on it.”
      </p>

      <Callout type="important" title="Analogy: the eager intern">
        Treat Claude like a brilliant but overconfident intern who never says “I don&apos;t
        know.” The work is often excellent — but you would still check their figures before
        forwarding them to the CEO. Your job is to be the editor, not the rubber stamp.
      </Callout>

      <h2 id="deep-explanation">Deep explanation: what can go wrong</h2>
      <p>
        Output problems fall into a few recognizable categories. Learning to name them is
        half the battle, because each has a distinct fix.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-4">Problem</th>
              <th className="py-2 pr-4">What it looks like</th>
              <th className="py-2">How you catch it</th>
            </tr>
          </thead>
          <tbody className="[&>tr]:border-b">
            <tr>
              <td className="py-2 pr-4 font-medium">Hallucination</td>
              <td className="py-2 pr-4">Invented citation, statistic, quote, or URL</td>
              <td className="py-2">Verify against an authoritative source</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Inconsistency</td>
              <td className="py-2 pr-4">Output contradicts itself or your data</td>
              <td className="py-2">Cross-read and reconcile with the source</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Incompleteness</td>
              <td className="py-2 pr-4">Missing a required section or key detail</td>
              <td className="py-2">Check against a requirements list</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Bias</td>
              <td className="py-2 pr-4">Unfair, job-irrelevant skew or loaded language</td>
              <td className="py-2">Ask “is this fair and justified?”</td>
            </tr>
            <tr>
              <td className="py-2 pr-4 font-medium">Audience mismatch</td>
              <td className="py-2 pr-4">Right facts, wrong tone/depth for the reader</td>
              <td className="py-2">Adapt tone and detail per audience</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 id="hallucinations">Hallucinations in depth</h3>
      <p>
        A <strong>hallucination</strong> is a confident statement that is false, unsupported,
        or fabricated. The dangerous ones look <em>more</em> credible than the truth:
        precise section numbers (“Section 7(b)(3)”), exact figures (“by 37.4%”), named
        studies, and real-looking URLs. The specificity is exactly what makes them
        persuasive — and exactly why you must verify anything specific and consequential.
      </p>

      <Callout type="mistake" title="The trap: confidence ≠ correctness">
        Asking Claude “Are you sure?” or “Rate your confidence” does <strong>not</strong>{" "}
        validate a claim. The model can be confidently wrong and will often reaffirm its own
        error. Verification must come from an <em>independent, authoritative</em> source.
      </Callout>

      <h2 id="internal-architecture">The evaluation workflow (mental architecture)</h2>
      <p>
        Turn evaluation into a repeatable pipeline rather than a gut feeling. Every output
        that matters should pass through the same gate.
      </p>

      <Mermaid
        caption="The output validation pipeline — from generation to a ship/edit/escalate decision"
        chart={`flowchart TD
  A[Claude output] --> B{Accurate?<br/>facts & citations verified}
  B -- No --> F[Correct against source]
  B -- Yes --> C{Complete?<br/>all required points}
  C -- No --> F
  C -- Yes --> D{Fair & unbiased?}
  D -- No --> F
  D -- Yes --> E{High stakes /<br/>irreversible / regulated?}
  E -- Yes --> H[Human / expert review]
  E -- No --> G[Adapt for audience & ship]
  F --> C
  H --> G`}
      />

      <h2 id="components">Components of the skill</h2>

      <h3 id="fact-checking">1. Fact-checking &amp; verification</h3>
      <p>
        Extract each checkable claim (numbers, names, dates, citations) and confirm it
        against a trustworthy source — official documents, primary data, or a system of
        record. Do <em>not</em> verify by re-asking the model in the same chat; it may
        repeat the same mistake.
      </p>

      <h3 id="detecting-bias">2. Detecting bias &amp; inconsistency</h3>
      <p>
        Read for contradictions (does paragraph 2 disagree with paragraph 5?) and for unfair
        skew (are recommendations driven by job-irrelevant group traits, or is the language
        loaded?). Both require correction before use.
      </p>

      <h3 id="human-review">3. Deciding when humans must review</h3>
      <p>
        Scale scrutiny to <strong>stakes</strong>, <strong>reversibility</strong>,{" "}
        <strong>regulation</strong>, and <strong>audience</strong>. A brainstorm for lunch
        needs none; a signed contract clause or a compliance summary needs expert review —
        and often <strong>escalation</strong> to specialists.
      </p>

      <Mermaid
        caption="Decision tree: does this output need human review?"
        chart={`flowchart TD
  S{Is it high-stakes or irreversible?} -- Yes --> R[Require human review]
  S -- No --> Reg{Regulated, legal, or external-facing?}
  Reg -- Yes --> R
  Reg -- No --> Exp{Outside your expertise?}
  Exp -- Yes --> R
  Exp -- No --> Ok[Self-review may suffice]`}
      />

      <h3 id="editing-adapting">4. Editing, adapting &amp; comparing outputs</h3>
      <p>
        Refine outputs for the intended audience — change tone, depth, and structure while
        keeping facts constant. When choosing between drafts, compare them against explicit
        criteria, not surface signals like length.
      </p>

      <h3 id="output-formats">5. Choosing the output format</h3>
      <p>
        Match the format to the use: <strong>inline</strong> for short conversational
        answers; <strong>artifacts</strong> for substantial, reusable, editable documents or
        code; <strong>structured data</strong> (tables, JSON) when another system will
        consume it.
      </p>

      <Mermaid
        caption="Picking the right output format"
        chart={`flowchart LR
  Q{What will happen to the output?} --> A[Quick answer in conversation]
  Q --> B[Long doc you'll edit & reuse]
  Q --> C[Feed into another tool/system]
  A --> A1[Inline reply]
  B --> B1[Artifact]
  C --> C1[Structured data: table / JSON]`}
      />

      <h2 id="workflow">Workflow: validate before you rely</h2>
      <ol className="list-decimal space-y-1 pl-6">
        <li>Extract the checkable claims from the output.</li>
        <li>Verify each against an authoritative source.</li>
        <li>Check completeness against your requirements.</li>
        <li>Scan for contradictions and bias.</li>
        <li>Assess stakes → decide self-review vs. human/expert review.</li>
        <li>Adapt tone/format for the audience.</li>
        <li>Ship, edit, or escalate.</li>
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
          <p className="text-sm">Spot-check a single factual claim.</p>
          <CodeBlock
            language="text"
            filename="verify.txt"
            code={`Output claim: "The policy allows a 30-day refund."
Action: Open the official refund policy -> it says 14 days.
Decision: Correct the figure to 14 days before publishing.`}
          />
        </TabsContent>
        <TabsContent value="intermediate">
          <p className="text-sm">A reusable validation prompt to pressure-test an output.</p>
          <CodeBlock
            language="text"
            filename="self-critique.txt"
            code={`Review the draft below. List:
1) Any factual claims that need external verification.
2) Any internal contradictions.
3) Any claims presented as certain but actually uncertain.
Do NOT rewrite it yet — just surface risks.

Draft: """{{draft}}"""`}
          />
          <Callout type="note" title="Why this helps">
            Asking Claude to surface <em>risks</em> is useful triage — but you still confirm
            the flagged claims against real sources yourself. The model helps you look; it
            does not replace verification.
          </Callout>
        </TabsContent>
        <TabsContent value="production">
          <p className="text-sm">A team validation gate embedded in a workflow.</p>
          <CodeBlock
            language="text"
            filename="review-gate.md"
            code={`Before any AI-drafted content is published, reviewer confirms:
[ ] All figures/dates/citations verified against source of record
[ ] No internal contradictions
[ ] No unfair or job-irrelevant bias
[ ] Correct tone/format for the audience
[ ] Stakes assessed; expert sign-off if high-stakes/regulated
Reviewer: __________   Date: ______`}
          />
        </TabsContent>
        <TabsContent value="wrong">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
              <p className="mb-2 text-sm font-semibold text-destructive">Incorrect</p>
              <CodeBlock
                language="text"
                code={`Claude sounds sure and cited a section
number, so I forwarded the compliance
summary to the regulator as-is.`}
              />
              <p className="text-sm text-muted-foreground">
                Relied on confidence + an unverified citation for a high-stakes audience.
              </p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="mb-2 text-sm font-semibold text-emerald-600">Correct</p>
              <CodeBlock
                language="text"
                code={`I opened the official regulation, confirmed
the cited subsection word-for-word, fixed one
wrong figure, then had a subject-matter expert
sign off before submission.`}
              />
              <p className="text-sm text-muted-foreground">
                Verified against source + expert review for a regulated output.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      <h2 id="best-practices">Best practices, mistakes &amp; anti-patterns</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Callout type="remember" title="Best practices">
          <ul className="list-disc pl-4">
            <li>Verify specific, consequential claims against authoritative sources.</li>
            <li>Check completeness against an explicit requirements list.</li>
            <li>Scan for contradictions and unfair bias every time.</li>
            <li>Scale review to stakes; escalate high-stakes/regulated work.</li>
            <li>Adapt tone/format per audience; keep facts constant.</li>
          </ul>
        </Callout>
        <Callout type="mistake" title="Common mistakes & anti-patterns">
          <ul className="list-disc pl-4">
            <li>Treating confident tone or self-rated confidence as proof.</li>
            <li>“Verifying” by re-asking the model in the same chat.</li>
            <li>Publishing specific figures/citations without checking them.</li>
            <li>Sending one version to every audience unchanged.</li>
            <li>Skipping expert review on high-stakes outputs to save time.</li>
          </ul>
        </Callout>
      </div>

      <Callout type="exam-tip" title="Cost & efficiency angle">
        Validation is not just safety — a single unverified error in a customer email or
        filing can cost far more than the minutes it takes to check. Build the review gate
        once and reuse it; it pays for itself.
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
              <td className="py-2 pr-4">“It cited a source, so it&apos;s true.”</td>
              <td className="py-2">Citations can be fabricated; confirm the source exists and says that.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“High confidence means accurate.”</td>
              <td className="py-2">Confidence is unrelated to correctness.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Re-asking confirms the answer.”</td>
              <td className="py-2">Same context can repeat the same error; use an independent source.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Adapting means changing the facts.”</td>
              <td className="py-2">Adapt tone/depth/format only; facts stay identical.</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">“Longer/prettier draft is better.”</td>
              <td className="py-2">Compare on accuracy, completeness, and audience fit.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="interview-questions">Common interview / discussion questions</h2>
      <Callout type="interview" title="Practice explaining these aloud">
        <ul className="list-disc pl-4">
          <li>How do you tell a hallucination from a correct answer?</li>
          <li>Why isn&apos;t re-asking the model a valid way to verify a claim?</li>
          <li>What criteria decide whether an output needs human review?</li>
          <li>How do you adapt one analysis for executives vs. frontline staff?</li>
          <li>When would you choose an artifact over an inline reply, or structured data?</li>
        </ul>
      </Callout>
    </div>
  );
}
