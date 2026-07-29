"use client";

import * as React from "react";

import { getAllFlashcards } from "@/lib/content/aggregate";
import { DOMAINS } from "@/lib/nav";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FlashcardDeck } from "@/components/flashcard";
import { Button } from "@/components/ui/button";

export default function FlashcardsPage() {
  const all = React.useMemo(() => getAllFlashcards(), []);
  const [domain, setDomain] = React.useState<number | "all">("all");

  const available = React.useMemo(
    () => Array.from(new Set(all.map((c) => c.domain))).sort(),
    [all]
  );
  const cards = domain === "all" ? all : all.filter((c) => c.domain === domain);

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Flashcards" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Flashcards</h1>
      <p className="mt-2 text-muted-foreground">
        Flip, self-test, and mark cards as known. Your “known” cards are saved locally.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button
          variant={domain === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setDomain("all")}
        >
          All ({all.length})
        </Button>
        {available.map((n) => (
          <Button
            key={n}
            variant={domain === n ? "default" : "outline"}
            size="sm"
            onClick={() => setDomain(n)}
          >
            D{n}: {DOMAINS.find((d) => d.number === n)?.title.split(" ")[0]}
          </Button>
        ))}
      </div>

      {cards.length > 0 ? (
        <FlashcardDeck cards={cards} title={domain === "all" ? "All domains" : `Domain ${domain}`} />
      ) : (
        <p className="mt-6 text-sm text-muted-foreground">
          Flashcards will appear here as domains are published.
        </p>
      )}
    </div>
  );
}
