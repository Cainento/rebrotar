# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

Phases 1–3 are built and live (Astro 7 static site): the brand kit (`brand/`), the brand guide (`/marca`), the full landing page (`/`) and `/privacidade`. `PLAN.md` is still the source of truth for decisions. Git: `main` on GitHub, auto-deployed by Vercel.

Commands:
- `npm run dev` / `npm run build` / `npm run preview` (port 4321)
- `npm run brand` rebuilds the logo SVGs/PNGs and syncs `public/` + `src/generated/brand.json`; `brand:social`, `brand:motion`, `brand:all` rebuild the social kit and motion files; `brand:instagram` rebuilds the Instagram launch kit in `brand/instagram/` (copy pulled from `pt.ts`; guide in `brand/instagram/LEIA-ME.md`, captions and alt text in `legendas.md`). Shared social styles live in `brand/scripts/social-core.mjs`
- `node scripts/photos.mjs` crops founder photos from `content/fotos/` (originals, never served) into `public/fundadores/*.webp`
- Deploy: push to `main` on GitHub (https://github.com/Cainento/rebrotar, public). Vercel builds it automatically (framework Astro, `npm run build`, which runs the brand-kit `prebuild` first) and publishes to https://rebrotar-mauve.vercel.app. Other branches and pull requests get preview URLs. `.gitignore` keeps out `content/fotos/` originals, the original PDF (it has personal phone numbers), `dist/` and the generated `public/marca/`.
- `node scripts/a11y.mjs <url> [w] [h]` runs axe-core (WCAG 2.2 AA); `node scripts/overflow.mjs <url>` checks horizontal overflow 320–1180 px; `node scripts/tour.mjs <url> <outDir> [w] [h] [n]` takes scroll screenshots. Keep one-off test scripts out of the repo (use `node -e` or the scratchpad).

## What Rebrotar is

Rebrotar is a social project in Goianésia–GO that turns recycled plastic into 3D-printed hydroponic systems for low-income families and *catadores* (waste pickers). A working prototype exists. There is no pilot yet. The site content is in PT-BR.

## Architecture (as built)

- **Astro 7 (static) + TypeScript**, **GSAP** (ScrollTrigger, SplitText), **Lenis** smooth scroll, **Three.js** (hero tower only), **MapLibre** (loaded on demand).
- `src/pages/index.astro` (single long-scroll landing), `marca.astro` (brand guide + downloads), `privacidade.astro`.
- `src/config.ts` holds **all** project facts: WhatsApp, email, address/coordinates, socials (links render only when set), Web3Forms key, site URL. Never hard-code these in components.
- `src/i18n/pt.ts` holds **every** user-facing string, including the founders' bios (originals and notes in `content/fundadores.md`).
- `src/styles/tokens.css`: palette (`--floresta`, `--papel`, `--broto`, `--solar`, `--sol`, `--agua`, `--nevoa`), type scale, spacing, easing.
- `src/components/sections/*.astro`: one component per section, each with its own `<script>` (GSAP) and scoped styles. `src/scripts/motion.ts` sets up Lenis + ScrollTrigger and the shared `[data-reveal]` / `[data-split]` reveals.
- `src/scripts/three/tower.ts`: procedural hero tower (no GLB). It prints itself, then plants grow. A layered **pot with a closed lid** is the base (hydroponic reservoir: never soil). Drag rotates it (inertia, `touch-action: pan-y` so vertical swipes scroll); leaves are damped springs that the pointer brushes.
- `src/components/brand/Logo.astro` is the parametric logo; `brand/scripts/logo-core.mjs` is the single source of its geometry. Cycle scenes come from `src/generated/brand.json` (`scenes`).

### Motion details worth knowing

- **Ciclo** (`Ciclo.astro`), desktop with motion: the whole section (intro + steps + ring) fits one screen and pins at `top top`. No `anticipatePin`: it causes a visible snap with Lenis. Each step owns one scroll unit: its scene prints layer by layer (bands trimmed to the shape, serpentine, with a print head) while the ring advances to the next node. Step 5's segment is the orange bridge 5→1, then "O ciclo se replica ↻" appears. Mobile / reduced motion: no pin, cards print on enter (reduced: static).
- **Manifesto**: pinned for 1.4 screens, words light up while pinned.
- `[data-reveal]` is a smooth bottom-up uncover (`power3.out`). Avoid `steps()` easing: it reads as low fps.

## Rules that are easy to break

- **Honesty:** never invent impact numbers, testimonials or photos of people. There are no AI-generated "community" images. Metrics show `—` / "começa no piloto" until real data exists, and the copy describes the project as a prototype in development.
- **Contact:** the only phone is the project WhatsApp, presented as "Rebrotar". Never put personal names on phone numbers.
- **Color:** forest (`--floresta`) is the anchor, plus one vibrant color per view. Use at most one `--solar` CTA per view. Use `--agua` only for hydroponics and water flow.
- **Motion vocabulary:** things *print* (line by line, bottom-up), *grow* (spring from the stem) or *flow* (water along paths). Don't add generic fade-ups. Motion must be smooth (no stepped easing) and scroll-linked animations must start only once their section is fully in view. Every animation needs a `prefers-reduced-motion` static fallback, and 3D falls back to a still render.
- **Budgets:** Lighthouse ≥ 95 (mobile), LCP < 2.0 s, first-view JS < 120 KB gzip. Lazy-load the 3D chunk near the viewport. The site must meet WCAG 2.2 AA.
- **No internal notes on public pages:** never put "a confirmar", TODOs or pending decisions in user-facing copy (site, Instagram). Pending items live in `PLAN.md`, this file or the conversation. If something isn't decided, leave it out or state it as a plan.
- **Licenses (confirmed):** tower hardware CERN-OHL-S v2, documentation CC BY-SA 4.0, site code MIT (`LICENSE`). The brand and the founders' photos are not openly licensed.
- **No tracking cookies (LGPD).** Maps use MapLibre with OSM tiles (no Google key). Forms use Web3Forms with a honeypot and a consent checkbox.

## Prototype model

Rebrotar has no tower model of its own yet. It will design its own open tower later. Do not mention, link or use any third-party model (the earlier MakerWorld design was removed from the project on 2026-12-03). The 3D viewer needs Rebrotar's own STL/STEP (`PLAN.md` §8). Until then the hero uses the stylized procedural tower in `src/scripts/three/tower.ts`.

## Pending (needs the user)

- Project email (Zoho Mail recommended) → `SITE.contact.email`.
- Domain (rebrotar.eco.br recommended) → connect on Vercel, set `SITE_URL`.
- A real test submission of each form (Web3Forms delivers to the inbox the key was created with).
