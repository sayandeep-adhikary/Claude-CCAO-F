"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { GLOSSARY } from "@/lib/glossary";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Badge } from "@/components/ui/badge";

export default function GlossaryPage() {
  const [query, setQuery] = React.useState("");

  const filtered = GLOSSARY.filter((t) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q)
    );
  }).sort((a, b) => a.term.localeCompare(b.term));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Glossary" }]} />
      <h1 className="text-3xl font-bold tracking-tight">Glossary</h1>
      <p className="mt-2 text-muted-foreground">
        Every key term you need for the exam, in plain language.
      </p>

      <div className="mt-5 flex items-center gap-2 rounded-md border px-3">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter terms…"
          className="h-11 w-full bg-transparent text-sm outline-none"
        />
      </div>

      <dl className="mt-6 space-y-3">
        {filtered.map((t) => (
          <div key={t.term} className="rounded-xl border p-4">
            <div className="flex items-center justify-between gap-2">
              <dt className="font-semibold">{t.term}</dt>
              {t.domain && <Badge variant="secondary">Domain {t.domain}</Badge>}
            </div>
            <dd className="mt-1 text-sm text-muted-foreground">{t.definition}</dd>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground">No terms match “{query}”.</p>
        )}
      </dl>
    </div>
  );
}
