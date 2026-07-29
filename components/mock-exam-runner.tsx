"use client";

import * as React from "react";
import { AlertCircle, CheckCircle2, Clock, RotateCcw, XCircle } from "lucide-react";

import type { Question } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useProgress } from "@/components/progress-provider";

function arraysEqual(a: number[], b: number[]) {
  const sa = [...a].sort();
  const sb = [...b].sort();
  return sa.length === sb.length && sa.every((v, i) => v === sb[i]);
}

function fmt(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function MockExamRunner({
  id,
  title,
  durationMinutes,
  questions,
}: {
  id: string;
  title: string;
  durationMinutes: number;
  questions: Question[];
}) {
  const { recordQuiz } = useProgress();
  const [started, setStarted] = React.useState(false);
  const [current, setCurrent] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, number[]>>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [remaining, setRemaining] = React.useState(durationMinutes * 60);
  const recorded = React.useRef(false);

  const score = questions.reduce(
    (acc, q) => acc + (arraysEqual(answers[q.id] ?? [], q.answer) ? 1 : 0),
    0
  );

  const finish = React.useCallback(() => {
    setSubmitted(true);
    if (!recorded.current) {
      recorded.current = true;
      recordQuiz({ id, title, score, total: questions.length, takenAt: Date.now() });
    }
  }, [id, title, score, questions.length, recordQuiz]);

  React.useEffect(() => {
    if (!started || submitted) return;
    if (remaining <= 0) {
      finish();
      return;
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [started, submitted, remaining, finish]);

  const q = questions[current];
  const answered = Object.keys(answers).length;

  const toggle = (idx: number) => {
    if (submitted) return;
    const multi = q.type === "multi";
    setAnswers((a) => {
      const cur = a[q.id] ?? [];
      if (multi) {
        return {
          ...a,
          [q.id]: cur.includes(idx) ? cur.filter((x) => x !== idx) : [...cur, idx],
        };
      }
      return { ...a, [q.id]: [idx] };
    });
  };

  const restart = () => {
    setStarted(false);
    setSubmitted(false);
    setAnswers({});
    setCurrent(0);
    setRemaining(durationMinutes * 60);
    recorded.current = false;
  };

  if (!started) {
    return (
      <div className="rounded-xl border bg-card p-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <Badge variant="secondary">
            <Clock className="mr-1 h-3 w-3" />
            {durationMinutes} min
          </Badge>
          <Badge variant="secondary">{questions.length} questions</Badge>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Simulate exam conditions: a countdown timer, one question at a time, and a full
          score breakdown with weak-topic analysis at the end.
        </p>
        <Button className="mt-4" onClick={() => setStarted(true)}>
          Start exam
        </Button>
      </div>
    );
  }

  if (submitted) {
    const pct = Math.round((score / questions.length) * 100);
    // Scaled-score estimate mapped to the 100–1000 range for feel only.
    const scaled = Math.round(100 + (score / questions.length) * 900);
    const passed = scaled >= 720;
    const byDomain = new Map<number, { correct: number; total: number }>();
    questions.forEach((qq) => {
      const d = qq.domain ?? 0;
      const rec = byDomain.get(d) ?? { correct: 0, total: 0 };
      rec.total += 1;
      if (arraysEqual(answers[qq.id] ?? [], qq.answer)) rec.correct += 1;
      byDomain.set(d, rec);
    });

    return (
      <div className="space-y-5">
        <div className="rounded-xl border bg-card p-6 text-center">
          <div
            className={cn(
              "mx-auto flex h-16 w-16 items-center justify-center rounded-full",
              passed ? "bg-emerald-500/15" : "bg-destructive/15"
            )}
          >
            {passed ? (
              <CheckCircle2 className="h-8 w-8 text-emerald-500" />
            ) : (
              <AlertCircle className="h-8 w-8 text-destructive" />
            )}
          </div>
          <h3 className="mt-3 text-2xl font-bold">
            {score} / {questions.length} correct ({pct}%)
          </h3>
          <p className="text-sm text-muted-foreground">
            Estimated scaled score ≈ {scaled} / 1000 · cut score 720 ·{" "}
            <span className={passed ? "text-emerald-600" : "text-destructive"}>
              {passed ? "Pass (simulated)" : "Below cut (simulated)"}
            </span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Scaled score is an illustrative estimate, not the official scoring formula.
          </p>
          <Button variant="outline" className="mt-4" onClick={restart}>
            <RotateCcw className="h-4 w-4" /> Retake
          </Button>
        </div>

        <div className="rounded-xl border bg-card p-6">
          <p className="mb-3 font-semibold">Weak-topic analysis</p>
          <div className="space-y-3">
            {Array.from(byDomain.entries())
              .sort((a, b) => a[0] - b[0])
              .map(([d, rec]) => {
                const p = Math.round((rec.correct / rec.total) * 100);
                return (
                  <div key={d}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>Domain {d || "—"}</span>
                      <span className={p < 70 ? "text-destructive" : "text-muted-foreground"}>
                        {rec.correct}/{rec.total} ({p}%)
                      </span>
                    </div>
                    <Progress value={p} />
                  </div>
                );
              })}
          </div>
        </div>

        <div className="space-y-4">
          {questions.map((qq, i) => {
            const sel = answers[qq.id] ?? [];
            const correct = arraysEqual(sel, qq.answer);
            return (
              <div key={qq.id} className="rounded-xl border bg-card p-4">
                <p className="font-medium">
                  {i + 1}. {qq.prompt}
                </p>
                <div className="mt-2 space-y-1 text-sm">
                  {qq.options.map((opt, oi) => (
                    <div
                      key={oi}
                      className={cn(
                        "flex items-center gap-2 rounded px-2 py-1",
                        qq.answer.includes(oi) && "bg-emerald-500/10",
                        sel.includes(oi) && !qq.answer.includes(oi) && "bg-destructive/10"
                      )}
                    >
                      {qq.answer.includes(oi) ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                      ) : sel.includes(oi) ? (
                        <XCircle className="h-4 w-4 text-destructive" />
                      ) : (
                        <span className="h-4 w-4" />
                      )}
                      <span>{opt}</span>
                    </div>
                  ))}
                </div>
                <p
                  className={cn(
                    "mt-2 rounded-lg border p-2 text-sm",
                    correct
                      ? "border-emerald-500/30 bg-emerald-500/5"
                      : "border-amber-500/30 bg-amber-500/5"
                  )}
                >
                  <span className="font-semibold">
                    {correct ? "Correct. " : "Review. "}
                  </span>
                  {qq.explanation}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const low = remaining <= 60;
  return (
    <div className="rounded-xl border bg-card">
      <div className="flex items-center justify-between border-b px-5 py-3">
        <span className="text-sm text-muted-foreground">
          Question {current + 1} of {questions.length}
        </span>
        <Badge variant={low ? "destructive" : "secondary"}>
          <Clock className="mr-1 h-3 w-3" />
          {fmt(remaining)}
        </Badge>
      </div>

      <div className="px-5 pt-3">
        <Progress value={((current + 1) / questions.length) * 100} />
      </div>

      <div className="p-5">
        <p className="font-medium">{q.prompt}</p>
        <span className="mt-1 inline-block text-xs text-muted-foreground">
          {q.type === "multi" ? "Select all that apply" : "Select one"}
        </span>
        <div className="mt-3 space-y-2">
          {q.options.map((opt, oi) => {
            const isSel = (answers[q.id] ?? []).includes(oi);
            return (
              <button
                key={oi}
                onClick={() => toggle(oi)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm transition-colors",
                  isSel ? "border-primary bg-primary/5" : "hover:bg-accent"
                )}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full border text-xs">
                  {String.fromCharCode(65 + oi)}
                </span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t px-5 py-3">
        <Button
          variant="outline"
          size="sm"
          disabled={current === 0}
          onClick={() => setCurrent((c) => c - 1)}
        >
          Previous
        </Button>
        <span className="text-xs text-muted-foreground">{answered} answered</span>
        {current < questions.length - 1 ? (
          <Button size="sm" onClick={() => setCurrent((c) => c + 1)}>
            Next
          </Button>
        ) : (
          <Button size="sm" onClick={finish}>
            Submit exam
          </Button>
        )}
      </div>
    </div>
  );
}
