# AGENTS.md — Project Guardrails & Decisions

## 0) Purpose (who/why)
A simple, fast, **static** portfolio for my wife (artist & education creator) with bilingual content (**EN/DE**). Emphasis on clarity, accessibility, image quality, and zero runtime security surface.

---

## 1) Non‑negotiables (constraints)
- **Static only** (no server, no client JS by default). The root page uses a small script for browser-language detection. Future interactivity via Astro islands (opt‑in hydration) only if/when needed.
- **Internationalization:** two locales (English/German) with SEO‑friendly URLs.
- **Performance:** lightweight pages, optimized images, minimal CSS (Tailwind utilities).
- **Accessibility:** alt text for artwork, logical headings, sufficient color contrast.

References:
- Astro i18n routing & helpers (official docs).
- Tailwind v4 with Astro via the **Vite plugin** (`@tailwindcss/vite`); the old `@astrojs/tailwind` integration is deprecated for Tailwind 4. [1](https://docs.astro.build/en/guides/internationalization/)[2](https://docs.astro.build/en/guides/integrations-guide/tailwind/)
---

## 2) Tech stack (decisions)
- **Framework:** Astro (static output).
- **Runtime:** **Node LTS** (target Node 22; Node 20+ acceptable).
- **Package manager:** **bun** (single lockfile `bun.lockb`).
- **Styling:** **Tailwind v4** via `@tailwindcss/vite`; `@tailwindcss/typography` for prose.
- **Language:** TypeScript preferred in `.astro` frontmatter and utilities.
- **Content format:** **MDX** via `@astrojs/mdx` — enables Astro component imports (Gallery, Image) inside content files.
- **No SPA framework** initially (React/Svelte/Vue). If needed later, prefer **Svelte** for small, self‑contained widgets.

References:
- Tailwind + Astro setup (official guides). [3](https://tailwindcss.com/docs/installation/framework-guides/astro)[4](https://tailwindcss.com/docs/guides/astro)

---

## 3) i18n strategy (routing & content)
- **Dynamic routing:** Single `[locale]/[...slug].astro` file handles all pages for both locales (eliminates per-page duplication).
- **Localized content** with Content Collections (frontmatter includes `locale: 'en' | 'de'`).
- **Language switcher**: URL segment swap (`/en/...` ↔ `/de/...`), located in the footer and, on mobile, the sticky header.
- **Root language detection:** `/` selects the first supported browser language, falling back to English. Explicit `/en/` and `/de/` URLs are never redirected based on browser language. Without JavaScript, the root page offers links to both languages.
- **Language tests:** Run `bun run build` before `bun run test:language`; the tests inspect the generated pages.
- **HTML lang**: set per page from current route.
- **Build-time validation:** `scripts/check-i18n-pages.mjs` ensures every page exists in both EN/DE (fails build if missing translation).
  - **IMPORTANT:** Always use **identical filenames** across locales (e.g., `privacy.md` in both `/en/` and `/de/`). The validation script compares filenames, not content or titles. Different filenames will break the build.
- Optional: If we later want automatic route generation/fallbacks, adopt Astro's i18n config (`astro.config.* -> i18n.locales/defaultLocale`). [1](https://docs.astro.build/en/guides/internationalization/)

**Out of scope for now:** domain‑per‑locale, server-side auto‑redirect by `Accept-Language`.

---

## 4) Information architecture (initial)
- **Top‑level pages (per locale):** Home, Über mich / About me, Projekt Zukunft / Future Project, Kommunikation / Communication, Kreativ / Creative, Kontakt / Contact.
- **URL slugs:** Short, language-neutral: `/about/`, `/zukunft/`, `/training/`, `/creative/`, `/contact/`, `/privacy/`.
- **Content model (works):**
  Frontmatter: `title`, `description?`.
  Page head: `heading?`, `lead?` (falls back to `description`), `hero?` (`stage`, `flip`, `showcase`, `banner`), `image?`, `imageAlt?`, `action?`. A page without `hero` renders as a plain text document (Privacy).
- **Assets:** `/src/assets/images/` (Astro-optimized), `/src/assets/fonts/` (self-hosted, OFL).

---

## 5) Visual system (Tailwind)
- **The system is locked in [design.md](./design.md).** Read it before any visual change.
- **Design tokens:** `src/styles/tokens.css` is the only place for colours, fonts, sizes and spacing. `base.css` holds element defaults and `global.css` holds the components.
- **Composition:** pages are MDX with `<section>` elements and the layout classes from `global.css` (`split`, `aside`, `cols`, `rows`, `cream`). Keep the EN and DE structure identical.
- **Fonts:** never load fonts from a third-party server (GDPR).
- **Typography plugin:** `@tailwindcss/typography` styles long legal text only.

Reference: Tailwind v4 + Astro via Vite plugin. [3](https://tailwindcss.com/docs/installation/framework-guides/astro)
---

## 6) Images & performance
- **Authoring rule:** provide **alt text** and a reasonably sized source image (e.g., 1600–2400px long edge). Keep under ~500–800 KB where possible.
- **Initial approach:** ship pre‑optimized JPEG/WebP; no client JS galleries.
- **Later option:** adopt Astro’s asset/image tooling for responsive variants; still static at build time.

---

## 7) Accessibility & SEO checklist
- `<html lang="en|de">`, descriptive titles/meta per page.
- `hreflang` alternates between EN/DE.
- Semantic landmarks (header/main/nav/footer).
- Color contrast meets WCAG AA.
- Optional at build time: sitemap integration (`@astrojs/sitemap`). (Static, safe.)

Reference: Astro’s GitHub Pages deploy action and config support custom `site` URL used for sitemap/base paths. [5](https://docs.astro.build/en/guides/deploy/github/)

---

## 8) Hosting & CI/CD (GitHub Pages)
- **Host:** GitHub Pages.
- **Deploy:** official **withastro/action** workflow on pushes to `main`.
  - The action auto‑detects the package manager from the repo’s lockfile and lets us pin Node version (we’ll keep Node 22).
  - No secrets/env needed for static sites.

References:
- Astro GitHub Pages guide & official action (supports npm/pnpm/yarn/bun; Node version configurable). [5](https://docs.astro.build/en/guides/deploy/github/)[6](https://github.com/withastro/action)

---

## 9) Code quality & repo conventions
- **Formatting:** Prettier (Astro + Tailwind plugin optional for class sorting).
- **Linting:** keep minimal; rely on TypeScript + editor hints.
- **Branches:** feature branches → PR → `main` (auto‑deploy).
- **Handoff:** commit and push verified changes to the feature branch without waiting for a separate request. Fetch and check the target branch first; do not push directly to `main`.
- **Do not mix package managers**; **do not commit multiple lockfiles**. Use `bun` for all package operations. [5](https://docs.astro.build/en/guides/deploy/github/)

---

## 10) Security posture
- No forms posting to third‑party endpoints.
- No analytics/trackers initially.
- No external scripts unless strictly necessary; if added, load with integrity and minimal scope.

---

## 11) Future extensions (opt‑in only)
- **Lightbox or filters** for the works grid via a **Svelte island** (`client:visible`) if UX warrants it; otherwise stay static.
- **CMS** (headless) and webhooks are **explicitly out of scope** for v1.

---

## 12) Definition of Done (v1)
- Pages present in **EN/DE** with consistent nav & footer.
- Works grid renders localized entries from Content Collections.
- All images have alt text; Lighthouse: performance ≥ 90 on mobile.
- GitHub Pages deploy succeeds from `main` on each push.
``