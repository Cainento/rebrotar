# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

Phases 1–3 are built (Astro 7 static site): the brand kit (`brand/`), the brand guide (`/marca`), the full landing page (`/`) and `/privacidade`. `PLAN.md` is still the source of truth for decisions. Git: `main` on GitHub, auto-deployed by Vercel.

Commands:
- `npm run dev` / `npm run build` / `npm run preview` (port 4321)
- `npm run brand` rebuilds the logo SVGs/PNGs and syncs `public/` + `src/generated/brand.json`; `brand:social`, `brand:motion`, `brand:all` rebuild the social kit and motion files
- `node scripts/photos.mjs` crops founder photos from `content/fotos/` (originals, never served) into `public/fundadores/*.webp`
- Deploy: push to `main` on GitHub (https://github.com/Cainento/rebrotar, public). Vercel builds it automatically (framework Astro, `npm run build`, which runs the brand-kit `prebuild` first) and publishes to https://rebrotar-mauve.vercel.app. Other branches and pull requests get preview URLs. `.gitignore` keeps out `content/fotos/` originals, the original PDF (it has personal phone numbers), `dist/` and the generated `public/marca/`.
- `node scripts/a11y.mjs <url> [w] [h]` runs axe-core (WCAG 2.2 AA); `node scripts/tour.mjs <url> <outDir> [w] [h] [n]` takes scroll screenshots

## What Rebrotar is

Rebrotar is a social project in Goianésia–GO that turns recycled plastic into 3D-printed hydroponic systems for low-income families and *catadores* (waste pickers). A working prototype exists. There is no pilot yet. The site content is in PT-BR.

## Planned architecture (from PLAN.md §1 and §6)

- **Astro 5 + TypeScript**, with **GSAP** (ScrollTrigger, SplitText, DrawSVG), **Lenis** smooth scroll and **Three.js** for the prototype viewer and the cycle scene.
- Single long-scroll landing page `src/pages/index.astro`, plus `marca.astro` (brand page) and `privacidade.astro`.
- `src/config.ts` holds **all** placeholders: WhatsApp, email, address, socials (links render only when set), Web3Forms key, domain. No sponsor is shown on the site. Never hard-code these values in components.
- `src/i18n/pt.ts` holds **every** user-facing string, so an EN locale can be added later without touching components.
- `src/styles/tokens.css` holds the palette, type scale, spacing and motion durations. Use the token names from `PLAN.md` §2 (`--floresta`, `--papel`, `--broto`, `--solar`, `--sol`, `--agua`, `--nevoa`).
- `src/components/brand/Logo.astro` is a parametric SVG logo ("Broto em Camadas"). `sections/*.astro` holds one component per page section. `three/*.ts` holds the 3D scenes. `src/scripts/motion/*.ts` holds one GSAP timeline per section.
- `brand/` holds the logo masters and the social kit. `public/` holds favicons, OG images, Draco-compressed `.glb` models and self-hosted fonts.

## Rules that are easy to break

- **Honesty:** never invent impact numbers, testimonials or photos of people. There are no AI-generated "community" images. Metrics show `—` / "começa no piloto" until real data exists, and the copy describes the project as a prototype in development.
- **Contact:** the only phone is the project WhatsApp, presented as "Rebrotar". Never put personal names on phone numbers.
- **Color:** forest (`--floresta`) is the anchor, plus one vibrant color per view. Use at most one `--solar` CTA per view. Use `--agua` only for hydroponics and water flow.
- **Motion vocabulary:** things *print* (line by line, bottom-up), *grow* (spring from the stem) or *flow* (water along paths). Don't add generic fade-ups. Every animation needs a `prefers-reduced-motion` static fallback, and 3D falls back to a still render.
- **Budgets:** Lighthouse ≥ 95 (mobile), LCP < 2.0 s, first-view JS < 120 KB gzip. Lazy-load the 3D chunk near the viewport. The site must meet WCAG 2.2 AA.
- **No tracking cookies (LGPD).** Maps use MapLibre with OSM tiles (no Google key). Forms use Web3Forms with a honeypot and a consent checkbox.

## Prototype model

Rebrotar has no tower model of its own yet. It will design its own open tower later. Do not mention, link or use any third-party model (the earlier MakerWorld design was removed from the project on 2026-12-03). The 3D viewer needs Rebrotar's own STL/STEP (`PLAN.md` §8). Until then the hero uses the stylized procedural tower in `src/scripts/three/tower.ts`.
