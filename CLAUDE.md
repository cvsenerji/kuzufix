# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server with Turbopack (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
npx tsc --noEmit # Type-check without emitting
```

## Architecture

**Stack:** Next.js 16 · React 19 · TypeScript 5 · Tailwind CSS v4 · shadcn/ui (Nova preset) · Framer Motion 12 · App Router

### Directory Structure

```
src/
  app/
    layout.tsx        # Root layout — Geist fonts, global metadata, body wrapper
    page.tsx          # Home route (/)
    globals.css       # Tailwind v4 directives + shadcn CSS custom properties
  components/
    ui/               # shadcn/ui auto-generated components (do not edit manually)
  lib/
    utils.ts          # cn() utility — merges clsx + tailwind-merge
public/               # Static assets served at root
```

### Key Conventions

- **Path alias:** `@/*` maps to `src/*` (tsconfig.json + Tailwind)
- **Tailwind v4:** No `tailwind.config.js` — all theming lives in `globals.css` via `@theme`
- **shadcn/ui:** Nova preset (Radix base, Lucide icons, Geist fonts, CSS variables). Add components with `npx shadcn@latest add <component>`
- **Framer Motion:** Import from `"framer-motion"`. Use `motion.*` components for animations
- **Turbopack:** Active by default with `next dev` — no extra flag needed
- **Strict TypeScript:** `strict: true`, `moduleResolution: "bundler"`
