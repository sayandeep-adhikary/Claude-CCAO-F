"use client";

import * as React from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";

import type { Question } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/components/progress-provider";

const typeLabel: Record<Question["type"], string> = {
  mcq: "Multiple choice",
  multi: "Multiple response",
  truefalse: "True / False",
  scenario: "Scenario",
  fill: "Fill in the blank",
};

function arraysEqual(a: number[], b: number[]) {
  const sa = [...a].sort();
  const sb = [...b].sort();
  return sa.length === sb.length && sa.every((v, i) => v === sb[i]);
}

export function Quiz({
  id,
  title,
  questions,
}: {
  id: string;
  title: string;
  questions: Question[];
}) {
  const { recordQuiz } = useProgress();
  const [selected, setSelected] = React.useState<Record<string, number[]>>({});
  const [submitted, setSubmitted] = React.useState(false);
  const recorded = React.useRef(false);

  const toggle = (qid: string, idx: number, multi: boolean) => {
    if (submitted) return;
    setSelected((s) => {
      const cur = s[qid] ?? [];
      if (multi) {
        return {
          ...s,
          [qid]: cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx],
        };
      }
      return { ...s, [qid]: [idx] };
    });
  };

  const score = questions.reduce((acc, q) => {
    const sel = selected[q.id] ?? [];
    return acc + (arraysEqual(sel, q.answer) ? 1 : 0);
  }, 0);

  const submit = () => {
    setSubmitted(true);
    if (!recorded.current) {
      recorded.current = true;
      recordQuiz({
        id,
        title,
        score,
        total: questions.length,
        takenAt: Date.now(),
      });
    }
  };

  const reset = () => {
    setSelected({});
    setSubmitted(false);
    recorded.current = false;
  };

  return (
    <div className="my-6 rounded-xl border bg-card">
      <div className="flex items-center justify-between border-b px-5 py-3">
        <h4 className="font-semibold">{title}</h4>
        {submitted && (
          <Badge variant={score === questions.length ? "success" : "secondary"}>
            {score} / {questions.length}
          </Badge>
        )}
      </div>
      <div className="divide-y">
        {questions.map((q, qi) => {
          const sel = selected[q.id] ?? [];
          const multi = q.type === "multi";
          const correct = submitted && arraysEqual(sel, q.answer);
          return (
            <div key={q.id} className="p-5">
              <div className="mb-3 flex items-start gap-2">
                <span className="mt-0.5 text-sm font-semibold text-muted-foreground">
                  {qi + 1}.
                </span>
                <div>
                  <p className="font-medium">{q.prompt}</p>
                  <span className="mt-1 inline-block text-xs text-muted-foreground">
                    {typeLabel[q.type]}
                    {multi ? " — select all that apply" : ""}
                  </span>
                </div>
              </div>
              <div className="space-y-2 pl-6">
                {q.options.map((opt, oi) => {
                  const isSel = sel.includes(oi);
                  const isAnswer = q.answer.includes(oi);
                  return (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => toggle(q.id, oi, multi)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                        !submitted && isSel && "border-primary bg-primary/5",
                        !submitted && !isSel && "hover:bg-accent",
                        submitted && isAnswer && "border-emerald-500 bg-emerald-500/10",
                        submitted && isSel && !isAnswer && "border-destructive bg-destructive/10"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs",
                          isSel && "border-primary"
                        )}
                      >
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {submitted && isAnswer && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      )}
                      {submitted && isSel && !isAnswer && (
                        <XCircle className="h-4 w-4 text-destructive" />
                      )}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div
                  className={cn(
                    "mt-3 ml-6 rounded-lg border p-3 text-sm",
                    correct ? "border-emerald-500/40 bg-emerald-500/5" : "border-amber-500/40 bg-amber-500/5"
                  )}
                >
                  <span className="font-semibold">
                    {correct ? "Correct. " : "Review. "}
                  </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-end gap-2 border-t px-5 py-3">
        {submitted ? (
          <Button variant="outline" size="sm" onClick={reset}>
            <RotateCcw className="h-4 w-4" /> Retry
          </Button>
        ) : (
          <Button size="sm" onClick={submit}>
            Submit answers
          </Button>
        )}
      </div>
    </div>
  );
}
