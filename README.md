# CCAO-F Study Hub

A comprehensive, interactive study course for the **Claude Certified Associate – Foundations (CCAO-F)** certification, built as a modern documentation website.

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + shadcn/ui-style components
- **Framer Motion** (flashcard animations)
- **Mermaid.js** (diagrams)
- **Lucide** icons
- **next-themes** (dark / light mode)
- Local-first progress tracking (localStorage)

## Features

- Deep theory for every exam objective, from beginner to advanced
- Mermaid flowcharts, decision trees, and architecture diagrams
- Interactive knowledge checks (MCQ, multi-response, true/false, scenario, fill-in-the-blank)
- Timed mock exams with scaled-score estimate and weak-topic analysis
- Flashcards with flip animation and "known" tracking
- Hands-on labs with revealable solutions
- Cheat sheets, glossary, and study roadmap
- Client-side search (Ctrl/⌘ + K)
- Progress dashboard, bookmarks, and quiz history (stored locally)
- Fully responsive, accessible, SEO-ready

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

Push the repository to GitHub and import it into Vercel. No environment variables or extra configuration are required — it deploys as a standard Next.js app.

## Content structure

- `lib/nav.ts` — domains, navigation, and exam facts
- `content/domains/domain-1/` — Chapter 1 (content, quiz, flashcards, labs)
- `lib/content/registry.ts` — maps domain slugs to published chapters
- Additional domains (2–7) are authored chapter-by-chapter and registered here.

## Disclaimer

This is an independent study aid based on the public CCAO-F exam guide. It is not
affiliated with or endorsed by Anthropic. Always defer to official Anthropic
documentation for current product behavior.
