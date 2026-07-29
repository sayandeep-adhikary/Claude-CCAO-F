import type { MockExam, Question } from "@/lib/types";
import { DOMAINS, EXAM_FACTS } from "@/lib/nav";
import { getAllReadyModules } from "@/lib/content/registry";

// Deterministic PRNG so statically generated exams are stable across builds.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rnd: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function questionsByDomain(): Map<number, Question[]> {
  const map = new Map<number, Question[]>();
  for (const mod of getAllReadyModules()) {
    map.set(mod.meta.number, [...mod.quiz]);
  }
  return map;
}

/** Build a single weighted exam of `size` questions using the given seed. */
function buildExam(id: string, title: string, seed: number, size: number): MockExam {
  const rnd = mulberry32(seed);
  const byDomain = questionsByDomain();
  const availableDomains = DOMAINS.filter((d) => (byDomain.get(d.number)?.length ?? 0) > 0);

  const picked: Question[] = [];
  const usedIds = new Set<string>();

  // Allocate slots per domain proportional to exam weight.
  for (const d of availableDomains) {
    const pool = shuffle(byDomain.get(d.number) ?? [], rnd);
    const slots = Math.max(1, Math.round((d.weight / 100) * size));
    for (const q of pool) {
      if (picked.length >= size) break;
      if (slots <= 0) break;
      if (!usedIds.has(q.id)) {
        picked.push(q);
        usedIds.add(q.id);
        if (picked.filter((p) => p.domain === d.number).length >= slots) break;
      }
    }
  }

  // Backfill to reach the target size from the whole pool.
  const all = shuffle(
    availableDomains.flatMap((d) => byDomain.get(d.number) ?? []),
    rnd
  );
  for (const q of all) {
    if (picked.length >= size) break;
    if (!usedIds.has(q.id)) {
      picked.push(q);
      usedIds.add(q.id);
    }
  }

  return {
    id,
    title,
    description: "Weighted, exam-like mix across all seven domains.",
    durationMinutes: EXAM_FACTS.timeLimitMinutes,
    questions: shuffle(picked, rnd).slice(0, size),
  };
}

export function getMockExams(): MockExam[] {
  const total = getAllReadyModules().reduce((n, m) => n + m.quiz.length, 0);
  // Real exam is 60 items; if the pool is smaller (early builds), cap to the pool size.
  const size = Math.min(EXAM_FACTS.items, total);
  return [1, 2, 3, 4, 5].map((n) =>
    buildExam(`mock-${n}`, `Mock Exam ${n}`, n * 97 + 13, size)
  );
}
