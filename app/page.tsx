import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  ClipboardCheck,
  DollarSign,
  FlaskConical,
  Layers,
  ListChecks,
  Map as MapIcon,
  Sparkles,
  Timer,
} from "lucide-react";

import { DOMAINS, EXAM_FACTS } from "@/lib/nav";
import { isDomainReady } from "@/lib/content/registry";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressDashboard } from "@/components/progress-dashboard";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:px-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary/10 via-background to-background p-8 md:p-12">
        <Badge variant="secondary" className="mb-4">
          <Sparkles className="mr-1 h-3 w-3" /> Exam code {EXAM_FACTS.code} · v1.0
        </Badge>
        <h1 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
          Master the Claude Certified Associate — Foundations exam
        </h1>
        <p className="mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
          A complete, interactive course built directly from the official exam guide:
          deep theory, visual diagrams, hands-on labs, quizzes, timed mock exams,
          flashcards, and cheat sheets — everything you need to pass with confidence.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/domains/prompting-and-task-execution">
              Start Domain 1 <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/roadmap">
              <MapIcon className="h-4 w-4" /> View study roadmap
            </Link>
          </Button>
        </div>
      </section>

      {/* Exam facts */}
      <section className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { label: "Questions", value: String(EXAM_FACTS.items), icon: ListChecks },
          { label: "Time limit", value: `${EXAM_FACTS.timeLimitMinutes} min`, icon: Timer },
          { label: "Passing score", value: `${EXAM_FACTS.passingScore}/${EXAM_FACTS.scaleMax}`, icon: ClipboardCheck },
          { label: "Exam fee", value: `$${EXAM_FACTS.feeUSD}`, icon: DollarSign },
        ].map((f) => (
          <Card key={f.label}>
            <CardContent className="flex flex-col gap-1 p-4">
              <f.icon className="h-4 w-4 text-primary" />
              <span className="text-2xl font-bold">{f.value}</span>
              <span className="text-xs text-muted-foreground">{f.label}</span>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Progress dashboard */}
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-semibold">Your progress</h2>
        <ProgressDashboard />
      </section>

      {/* Domains */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">The 7 exam domains</h2>
          <Link href="/domains" className="text-sm text-primary hover:underline">
            View all →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {DOMAINS.map((d) => {
            const ready = isDomainReady(d.slug);
            return (
              <Card key={d.id} className="transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">Domain {d.number}</Badge>
                    <Badge variant={ready ? "success" : "secondary"}>
                      {ready ? "Available" : "Coming soon"} · {d.weight}%
                    </Badge>
                  </div>
                  <CardTitle className="mt-2 text-lg">{d.title}</CardTitle>
                  <CardDescription>{d.summary}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant={ready ? "default" : "outline"} size="sm">
                    <Link href={`/domains/${d.slug}`}>
                      {ready ? "Study now" : "Preview"} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Feature grid */}
      <section className="mt-12">
        <h2 className="mb-4 text-xl font-semibold">Everything in this course</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: BookOpen, title: "Deep theory", desc: "Every objective explained from beginner to advanced with analogies." },
            { icon: Layers, title: "Visual diagrams", desc: "Mermaid flowcharts, decision trees, and architecture maps." },
            { icon: FlaskConical, title: "Hands-on labs", desc: "Guided exercises with objectives, steps, and solutions." },
            { icon: Brain, title: "Flashcards", desc: "Spaced-repetition style cards organized by domain." },
            { icon: ClipboardCheck, title: "Mock exams", desc: "Timed, full-length practice that mirrors the real exam." },
            { icon: ListChecks, title: "Cheat sheets", desc: "One-page summaries, mnemonics, and quick facts." },
          ].map((f) => (
            <Card key={f.title}>
              <CardContent className="p-5">
                <f.icon className="mb-3 h-5 w-5 text-primary" />
                <h3 className="font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
