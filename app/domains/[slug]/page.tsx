import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookMarked, Clock } from "lucide-react";

import { DOMAINS } from "@/lib/nav";
import { getDomainModule } from "@/lib/content/registry";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Callout } from "@/components/callout";
import { LessonActions } from "@/components/lesson-actions";
import { LabList } from "@/components/lab-list";
import { Quiz } from "@/components/quiz";
import { FlashcardDeck } from "@/components/flashcard";
import { TableOfContents } from "@/components/table-of-contents";
import { Card, CardContent } from "@/components/ui/card";

export function generateStaticParams() {
  return DOMAINS.map((d) => ({ slug: d.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const domain = DOMAINS.find((d) => d.slug === params.slug);
  if (!domain) return {};
  return {
    title: `Domain ${domain.number}: ${domain.title}`,
    description: domain.summary,
  };
}

export default function DomainPage({ params }: { params: { slug: string } }) {
  const domain = DOMAINS.find((d) => d.slug === params.slug);
  if (!domain) notFound();

  const mod = getDomainModule(domain.slug);
  const index = DOMAINS.findIndex((d) => d.slug === domain.slug);
  const prev = DOMAINS[index - 1];
  const next = DOMAINS[index + 1];

  return (
    <div className="mx-auto flex max-w-6xl gap-8 px-4 py-8 md:px-8">
      <article className="min-w-0 flex-1">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Domains", href: "/domains" },
            { label: `Domain ${domain.number}` },
          ]}
        />

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">Domain {domain.number}</Badge>
          <Badge variant="secondary">{domain.weight}% of exam</Badge>
          <Badge variant="secondary">
            <Clock className="mr-1 h-3 w-3" />
            {domain.readingTime}
          </Badge>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          {domain.title}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{domain.summary}</p>

        <div className="mt-4">
          <LessonActions id={domain.id} />
        </div>

        <Card className="mt-6">
          <CardContent className="p-5">
            <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold">
              <BookMarked className="h-4 w-4 text-primary" /> Exam objectives covered
            </p>
            <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {domain.objectives.map((o, i) => (
                <li key={i}>{o}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {mod ? (
          <>
            <div className="mt-8">
              <mod.Content />
            </div>

            {mod.labs.length > 0 && (
              <section className="mt-12">
                <h2 className="mb-1 text-2xl font-bold">Hands-on labs</h2>
                <p className="mb-4 text-sm text-muted-foreground">
                  Apply what you learned with these guided exercises.
                </p>
                <LabList labs={mod.labs} />
              </section>
            )}

            <section className="mt-12">
              <h2 className="mb-1 text-2xl font-bold">Knowledge check</h2>
              <p className="mb-4 text-sm text-muted-foreground">
                {mod.quiz.length} questions across multiple formats. Your best score is
                saved locally.
              </p>
              <Quiz
                id={`quiz-${domain.id}`}
                title={`Domain ${domain.number} Knowledge Check`}
                questions={mod.quiz}
              />
            </section>

            <section className="mt-12">
              <h2 className="mb-1 text-2xl font-bold">Flashcards</h2>
              <p className="mb-4 text-sm text-muted-foreground">
                Flip through {mod.flashcards.length} cards to lock in the key facts.
              </p>
              <FlashcardDeck
                cards={mod.flashcards}
                title={`Domain ${domain.number} Flashcards`}
              />
            </section>

            <section className="mt-12">
              <h2 className="mb-3 text-2xl font-bold">Revision notes</h2>
              <Callout type="remember" title="One-minute recap">
                <ul className="list-disc space-y-1.5 pl-4">
                  {mod.revisionNotes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              </Callout>
            </section>
          </>
        ) : (
          <Callout type="note" title="Chapter in production">
            The full lesson, labs, quizzes, and flashcards for this domain are being
            authored next. The objectives above reflect exactly what the exam guide lists
            for this domain, so you can begin self-study now.
          </Callout>
        )}

        {/* Prev / next */}
        <div className="mt-12 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-stretch sm:justify-between">
          {prev ? (
            <Button
              asChild
              variant="outline"
              className="h-auto w-full justify-start whitespace-normal py-3 text-left sm:w-auto sm:max-w-[48%]"
            >
              <Link href={`/domains/${prev.slug}`}>
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span className="flex flex-col">
                  <span className="text-xs text-muted-foreground">Previous</span>
                  <span>{prev.title}</span>
                </span>
              </Link>
            </Button>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next ? (
            <Button
              asChild
              variant="outline"
              className="h-auto w-full justify-end whitespace-normal py-3 text-right sm:w-auto sm:max-w-[48%]"
            >
              <Link href={`/domains/${next.slug}`}>
                <span className="flex flex-col items-end">
                  <span className="text-xs text-muted-foreground">Next</span>
                  <span>{next.title}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </Button>
          ) : (
            <span className="hidden sm:block" />
          )}
        </div>
      </article>

      <aside className="sticky top-20 hidden h-[calc(100vh-6rem)] w-56 shrink-0 overflow-y-auto xl:block">
        <TableOfContents />
      </aside>
    </div>
  );
}
