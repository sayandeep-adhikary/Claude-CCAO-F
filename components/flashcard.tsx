"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, RotateCw, X } from "lucide-react";

import type { Flashcard as FlashcardType } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useProgress } from "@/components/progress-provider";

export function FlashcardDeck({
  cards,
  title,
}: {
  cards: FlashcardType[];
  title?: string;
}) {
  const { toggleFlashcardKnown, isFlashcardKnown, hydrated } = useProgress();
  const [index, setIndex] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);

  if (cards.length === 0) return null;
  const card = cards[index];
  const known = hydrated && isFlashcardKnown(card.id);

  const go = (dir: number) => {
    setFlipped(false);
    setIndex((i) => (i + dir + cards.length) % cards.length);
  };

  return (
    <div className="my-6 rounded-xl border bg-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <h4 className="font-semibold">{title ?? "Flashcards"}</h4>
        <Badge variant="secondary">
          {index + 1} / {cards.length}
        </Badge>
      </div>

      <div
        className="relative min-h-[220px] cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
        style={{ perspective: 1200 }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${card.id}-${flipped}`}
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border bg-background p-6 text-center shadow-sm"
          >
            <span className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {flipped ? "Answer" : "Question"} · Domain {card.domain}
            </span>
            <p className="text-lg font-medium leading-relaxed">
              {flipped ? card.back : card.front}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-xs text-muted-foreground">
              <RotateCw className="h-3 w-3" /> Click to flip
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <Button variant="outline" size="icon" onClick={() => go(-1)} aria-label="Previous">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant={known ? "secondary" : "outline"}
          size="sm"
          onClick={() => toggleFlashcardKnown(card.id)}
          className="flex-1"
        >
          {known ? (
            <>
              <Check className="h-4 w-4" /> Known
            </>
          ) : (
            <>
              <X className="h-4 w-4" /> Mark as known
            </>
          )}
        </Button>
        <Button variant="outline" size="icon" onClick={() => go(1)} aria-label="Next">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
