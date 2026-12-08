# Rebrotar — Landing Page & Brand Plan

> Source material: `Rebrotar_Apresentacao_e_Identidade_Visual.pdf` (text used as a starting point, visuals discarded).
> Status: **Phase 1 (brand) and Phase 2–3 (landing) done.** Brand kit in `brand/`, guide at `/marca`, full landing at `/`, LGPD page at `/privacidade`. Checked at 1440 and 390 wide, no console errors. Next: real content (photos, Mayra, email, Web3Forms key), then QA (Lighthouse, a11y), domain and deploy. • Dec 2026
>
> Brand pipeline: `npm run brand` (SVG + PNG + sync to site) · `npm run brand:social` · `npm run brand:motion` · `npm run brand:all`

---

## 1. Decisions locked in

| Topic | Decision |
|---|---|
| Stack | **Astro 5 + TypeScript + GSAP (ScrollTrigger, SplitText, DrawSVG) + Lenis + Three.js** |
| Language | PT-BR at launch, all copy in `src/i18n/pt.ts` so EN can be added without touching components |
| Project stage | **Working prototype exists.** Copy says "protótipo em desenvolvimento, piloto a caminho". No invented numbers. |
| Visitor goals | Three paths: **Voluntários/makers · Parceiros/patrocinadores · Famílias & catadores** (no donation ask: the project is funded for now) |
| Contact | One project contact, presented as "Rebrotar": WhatsApp **+55 62 98620-9799** (no personal names on phones) |
| Address | Full address + map: Rua da Amora, nº 85, Nova Fiica II, Goianésia – GO (spelling confirmed); map: OpenStreetMap via MapLibre at -15.30313, -49.13108, loaded on click |
| 3D | **Rebrotar designs its own open tower** (decided Dec 2026; no third-party model is used, mentioned or kept in the project). The site uses a stylized brand tower in 3D until our design exists. |
| Sponsor | None shown on the site |
| Forms | Web3Forms (free, email delivery, honeypot + hCaptcha), one endpoint per path |
| Donations | **None for now.** No PIX/CNPJ on the site. Can be added later once there's an Associação Rebrotar |
| Logo | Claude's pick: see §2 |
| Domain/socials | None yet. Placeholders in `src/config.ts`; check `rebrotar.org.br` / `.com.br` and `@rebrotar` |

---

## 2. Brand identity — "Impresso em camadas, cultivado em ciclo"

### The big idea
What sets Rebrotar apart from every other green project is that **plastic is turned into plants through 3D printing**. A 3D printer builds objects **layer by layer**, and a plant also grows a little at a time. The whole identity is built on that one image.

### Logo: "Broto em Camadas" (Layered Sprout)
- **Symbol:** a sprout (stem + two asymmetric leaves) drawn entirely from **horizontal filament lines** with rounded ends, like the layer lines of an FDM print.
- **Color story inside the mark:** the bottom layers are **solar orange / sun yellow** (the recycled plastic) and shift up into **sprout green** at the leaf tips. The mark *is* the transformation, read bottom to top.
- **Cycle:** an open arc wraps the base of the stem like a pot or a returning loop. It is open on purpose: the cycle keeps growing.
- **Wordmark:** `rebrotar` in lowercase, in a customized grotesque. The "o" counters are slightly drop-shaped (water), and the descender of the second "r" picks up the filament-line rhythm.
- **Variants (all hand-built SVG):**
  - Horizontal lockup · stacked lockup · symbol only
  - Full color on paper · reversed on forest · 1-color black · 1-color white
  - **Small-size version** (≤ 48 px: favicon, IG avatar thumbnail): fewer and thicker layers, so it never turns into a blob (the PDF logo's main failure)
  - **Stencil/print-friendly version** for laser-cut signs, stickers and printed part tags
- **Motion signature:** the symbol "prints" itself line by line from bottom to top, then the leaves open with a soft spring. Used as the site preloader, the end card of Reels and the loading state everywhere.

### Palette (refined from the PDF, less "generic green")
| Token | Hex | Role |
|---|---|---|
| `--floresta` | `#0F2E28` | Ink, dark sections, anchor |
| `--papel` | `#F4EEDF` | Main background (warm editorial paper) |
| `--broto` | `#C3E14B` | Growth, highlights, active states |
| `--solar` | `#FF6A3D` | Action and CTAs (one per view, max) |
| `--sol` | `#FFB938` | Light, warmth, accents |
| `--agua` | `#3EA6B4` | **Hydroponics only**: water and nutrient flow in diagrams and the 3D view |
| `--nevoa` | `#DCE8D6` | Soft surfaces |

Rule: forest is the anchor, plus **one** vibrant color at a time.

### Typography
- **Display:** *Bricolage Grotesque* (variable): expressive, warm and slightly irregular, so it feels hands-on without being childish.
- **Body:** *Inter*: clarity.
- **Technical:** *JetBrains Mono* for labels, specs, file names and version tags (`v0.3 · PETG reciclado`). This is the "open-source / maker" voice.
- All self-hosted, subset to Latin, `font-display: swap`.

### Texture & art direction
- Subtle paper grain and a fine **layer-line pattern** as a recurring texture (on dividers, image masks and hover states).
- Blueprint / technical-drawing overlays (dimension lines, part numbers) for the open-source and prototype sections.
- **Real people only.** No AI-generated "community" photos. Until real photos arrive, use illustration and type-driven layouts. The site must never present fiction as fact.

### Brand deliverables (for social media)
`/brand` folder + a public **/marca** page on the site:
- SVG/PNG master files for every variant
- Instagram avatar (1080²), highlight covers, post and story templates (Figma-free: SVG/HTML templates)
- OG/share image, favicon set, apple-touch-icon, `manifest.webmanifest`
- Animated logo: **MP4 + GIF + Lottie JSON** for Reels/stories intros
- Mini brand guide: clear space, minimum sizes, do/don't, palette, type

---

## 3. Site map & experience

A single long-scroll landing page that tells one story, plus `/marca` and `/privacidade`.

### 0 · Preloader (≤ 1.2 s, skipped on repeat visits)
The logo prints layer by layer, the leaves open, then the curtain lifts into the hero.

### 1 · Hero
- Headline with kinetic type: **"O futuro não precisa ser comprado."**, then a scroll or delay reveals **"Ele pode ser construído."**, with the word *construído* drawn in layered lines.
- Visual: the **real prototype in 3D**, rotating slowly, with leaves growing out of it and water drops (shader) running through the channels. Lightly follows the mouse; gyroscope tilt on mobile.
- CTAs: **Participe** (primary, solar) · **Conheça o ciclo** (secondary)
- Small honest badge: `● Protótipo v0.x em desenvolvimento · Goianésia–GO`

### 2 · O problema → o que queremos transformar
Four statements that scroll in with big numbers and words, not cards. Barriers to technology · Material waste · Unequal access to growing food · Isolated initiatives.

### 3 · O Ciclo (the centerpiece, pinned scroll story)
A ~5-screen scroll-scrubbed sequence on one continuous canvas:
1. **Coleta e triagem:** a bottle tilts in; hands sort the plastic (catadores named as protagonists)
2. **Preparação:** the bottle shreds into flakes, labelled by polymer (PET, PETG, PP…)
3. **Fabricação:** flakes melt into a filament strand that flows into a nozzle and **prints a part, layer by layer**
4. **Cultivo:** the parts assemble into the prototype, water flows (`--agua`), lettuce grows
5. **Aprendizado e retorno:** the camera pulls back, the system becomes one of many, lines connect people, and the loop closes into the logo's open arc

A progress ring (the logo's arc) fills as you scroll. Each stage carries a short caption from the PDF, rewritten tighter.

### 4 · O Protótipo (interactive 3D)
- Honest framing: "A Torre Rebrotar está sendo desenhada do zero…" (no third-party design is mentioned). Real photos of the user's own printed tower (no designer photos).
- The 3D viewer shows the stylized Rebrotar tower (built in Three.js), swapped for the real Rebrotar CAD when it exists (Draco GLB)
- **Exploded-view toggle:** parts fly apart, each with a label and part number
- **"Do que é feito" toggle** (the PDF's safety principle turned into an interaction): parts are color-coded **recycled plastic** vs **certified material for water contact**. This shows the project's technical care instead of just claiming it.
- Spec sheet in mono type: version, number of plants, water volume, print time, materials, est. cost *(placeholders)*

### 5 · Participação justa & cuidado técnico
Two columns. **Catadores como parceiros** (transparency commitments) | **Segurança primeiro** (the material rules). Tone: confident and calm, not legalistic.

### 6 · Conhecimento aberto
Blueprint-styled section with file "cards": STL · STEP · BOM · Guia de montagem · Diário de testes, each with a version tag and a "em breve" or download state. GitHub link (placeholder) and license badges (CERN-OHL-S v2 for hardware, CC BY-SA 4.0 for docs; confirmed 2026-12-08). Copy: *"Se funciona, o conhecimento não fica trancado."*

### 7 · Onde estamos (honest roadmap)
A horizontal timeline: **Ideia ✓ → Protótipo (agora) → Piloto com famílias → Rede de núcleos**. The PDF's metrics block becomes an "O que vamos medir" panel: counters show `—` with "começa no piloto" until real data exists. No vanity numbers.

### 8 · Manifesto
A full-screen forest-green section. The manifesto reveals line by line, pinned on scroll, with the key words lit in `--broto`. It ends on **"Um futuro que se cultiva, fabrica e compartilha."** A "baixar como cartaz" (PDF/PNG) button supports the PDF's goal of using the manifesto on posters.

### 9 · Quem faz
Founders **Avila Cainan** and **Mayra Gabrilly**: large portraits with a layer-line mask reveal, role, a short bio and one sentence on "why". Photo and bio placeholders until the material arrives. A "Você também pode estar aqui" card links to Participe.

### 10 · Participe (conversion hub)
Three large tabs or paths, each with its own short form (Web3Forms):
- **Voluntário / maker:** skills (impressão 3D, hidroponia, educação, comunicação…), availability
- **Parceiro / patrocinador:** organization, type of support
- **Famílias & catadores:** a deliberately simple form with large fields and few questions, plus a WhatsApp alternative for people who prefer it

All forms: consent checkbox (LGPD), honeypot, success state with a growing-sprout animation.

### 11 · Visite / Contato
A map (MapLibre + a custom brand-styled map, free OSM tiles, no Google key) with a custom sprout pin, the full address, the WhatsApp button (pre-filled message) and email.

### 12 · Footer
A huge wordmark that "prints" in as you reach the bottom. Social links (placeholders) licenses, a link to `/marca`, and "Feito em Goianésia, com código aberto."

---

## 4. Motion system (wow, but disciplined)

- **Lenis** smooth scroll + **GSAP ScrollTrigger** for pinning and scrubbing; **SplitText** for kinetic type; **DrawSVG** for line/print effects (GSAP is fully free now).
- **One motion vocabulary:** things *print* (line by line, bottom-up), *grow* (spring scale from the stem), and *flow* (water along paths). Nothing just "fades up" without a reason.
- Custom cursor on desktop: a small seed that grows into a leaf over CTAs.
- Micro-interactions: buttons fill layer by layer on hover, and a sent form shows a sprout pop.
- **`prefers-reduced-motion`:** every animation has a static, fully readable fallback. The 3D falls back to a still render.
- 3D is lazy-loaded only when near the viewport; idle frames are paused off-screen.

## 5. Quality bar (definition of "flawless")

- Lighthouse **≥ 95** on Performance, Accessibility, Best Practices and SEO (mobile)
- LCP < 2.0 s on 4G; JS for the first view < 120 KB gzip (3D chunk loaded separately)
- WCAG 2.2 AA: contrast checked for every token pairing, full keyboard navigation, focus states styled on-brand, form errors announced
- Mobile-first: the scroll story is re-choreographed for vertical screens, not just shrunk
- Tested on Chrome, Safari (iOS) and Firefox; low-end Android check
- SEO: schema.org `NGO` + `Place`, OG images, sitemap, PT-BR meta
- LGPD: privacy page, no tracking cookies (Plausible/Umami analytics, optional)

## 6. Project structure

```
rebrotar/
├─ brand/                  # logo masters, social kit, animated logo exports
├─ public/                 # favicons, og, models (*.glb), fonts
├─ src/
│  ├─ config.ts            # contact, socials, sponsor, form keys (ALL placeholders live here)
│  ├─ i18n/pt.ts           # every string on the site
│  ├─ styles/tokens.css    # palette, type scale, spacing, motion durations
│  ├─ components/
│  │  ├─ brand/Logo.astro  # parametric SVG logo (variant, color, animated)
│  │  ├─ sections/*.astro  # Hero, Ciclo, Prototipo, Manifesto, Participe…
│  │  └─ three/*.ts        # prototype viewer, cycle scene
│  ├─ scripts/motion/*.ts  # GSAP timelines per section
│  └─ pages/ index.astro · marca.astro · privacidade.astro
└─ PLAN.md
```

## 7. Build phases

| # | Phase | Output | Checkpoint |
|---|---|---|---|
| 1 | **Brand** | Logo + all variants, tokens, animated logo, `/marca` page, social kit | You review the logo before it spreads to everything else |
| 2 | **Foundation** | Astro scaffold, tokens, type, layout grid, i18n, config, nav | |
| 3 | **Sections (static)** | All 12 sections responsive with final copy | Review the copy and layout |
| 4 | **Motion** | Preloader, hero, kinetic type, manifesto, print/grow/flow vocabulary | |
| 5 | **3D** | Prototype viewer + exploded/materials modes, cycle scene | Needs your STL/STEP |
| 6 | **Conversion** | Forms, map, WhatsApp | Test submissions reach the inbox |
| 7 | **QA & launch** | Perf/a11y/SEO passes, device testing, deploy (Vercel or Cloudflare Pages), domain | Go live |

## 8. What I need from you (everything else uses placeholders)

- [ ] STL/STEP of the Rebrotar tower (our own CAD project, not started)
- [x] Avila's bio (received, see `content/fundadores.md`)
- [ ] Founder **photos** (high-res, ideally in the workshop), **roles**, 2–3 sentence **bios**
- [ ] Photos or video of the prototype and the workspace (phone photos are fine; I'll grade them to the brand)
- [ ] Project **email** inbox (for forms and the footer)
- [ ] Confirm the neighborhood spelling: **"Nova Fiica II"**?
- [ ] Prototype specs: plants per unit, water volume, print time, materials, approximate cost
- [x] Open-source licenses: CERN-OHL-S v2 (hardware), CC BY-SA 4.0 (documentation), MIT (site code). Confirmed 2026-12-08
- [ ] Any partners or catador groups already involved (name/logo permission)
