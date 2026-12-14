# Technology Stack

**Project:** Mayur Khandare Developer Portfolio
**Researched:** 2026-12-14
**Context:** Brownfield modernization; preserve the existing Next.js App Router, React 19, TypeScript, and Tailwind 4 implementation.

## Executive Recommendation

Preserve the installed, compatible framework stack and make Next.js correctness, static delivery, metadata, accessibility, and browser verification the default implementation strategy:

- **Keep Next.js 16.3.5**
- **Keep React 19.2.8 and React DOM 19.2.8**
- **Keep TypeScript 5.9.3**
- **Keep Tailwind CSS 4.3.3 with `@tailwindcss/postcss` 4.3.3**
- **Keep npm with `package-lock.json`**
- **Use Node.js 20.9 or newer for development and CI**
- **Use Vercel for production, with preview deployments**
- **Add Playwright only as the browser/E2E verification tool**
- **Do not add a state library, UI kit, CMS, animation package, form backend, or API layer**

This is not a framework migration. It is a production-quality modernization of an already suitable static or mostly static portfolio.

## Recommended Stack

### Core Framework

| Technology | Installed/Recommended Version | Purpose | Why | Confidence |
|------------|-------------------------------|---------|-----|------------|
| Next.js | 16.3.5 | App Router, React Server Components, static rendering, metadata, image optimization, route handlers | Already installed and compatible with the project; official 2026 guidance uses App Router and Turbopack by default | HIGH |
| React | 19.2.8 | Component runtime and rendering | Exact version paired with Next.js 16.3.5; Server and Client Components are supported | HIGH |
| React DOM | 19.2.8 | Browser rendering | Must remain aligned with React | HIGH |
| TypeScript | 5.9.3 | Application and route-module type safety | Verified installed version; stable and compatible. Do not introduce TypeScript 7 during this milestone because it changes compiler behavior and is unnecessary for a brownfield portfolio | MEDIUM-HIGH |
| Tailwind CSS | 4.3.3 | Utility-first visual system | Verified installed version; `@import "tailwindcss"` plus `@tailwindcss/postcss` is the official Next.js integration | HIGH |

### Rendering and Component Model

| Choice | Recommendation | Rationale |
|--------|----------------|-----------|
| Route architecture | Keep `src/app` App Router only | Preserves the active route and framework conventions |
| Static content | Render portfolio sections as Server Components | Limits client JavaScript and keeps SEO and initial rendering reliable |
| Interactivity | Use small `"use client"` boundaries only | Use client components for theme state, mobile navigation, active-section state, scroll progress, and motion preferences |
| Data model | Centralize verified profile data in a typed local module | Avoid duplicated names, links, project fields, and resume URLs |
| Routing | Use `<Link>` for in-app navigation and ordinary anchors for external URLs/resume | Follow Next.js navigation conventions; do not introduce a client-side router |
| Loading strategy | Static render/prerender by default; no runtime API data fetching | Portfolio content is stable and does not need a database or CMS |

Official guidance: Next.js Server and Client Components should be split by capability: browser state and APIs belong in client boundaries; static rendering and reduced JavaScript belong on the server.

### Styling and UI

| Technology | Version | Purpose | Recommendation |
|------------|---------|---------|----------------|
| Tailwind CSS | 4.3.3 | Core responsive and component styling | Continue using utilities and CSS variables in `globals.css`; centralize recurring tokens |
| PostCSS | via 4.3.3 ecosystem | Tailwind compilation | Keep `@tailwindcss/postcss` in `postcss.config.mjs` |
| `next/font` | bundled with Next.js 16 | Self-hosted Google font delivery | Keep `Inter` and `Lora` or replace them deliberately; do not add `@import` remote font CSS |
| Native CSS | N/A | Theme variables and small reusable effects | Use CSS for theme/custom properties and `prefers-reduced-motion`; avoid a CSS-in-JS runtime |

### Images and Assets

Use `next/image` for profile and project images, with correct intrinsic dimensions or static imports. Prefer static-imported local assets where possible so Next.js can infer dimensions and blur placeholders. Preserve existing public assets until duplicates and usage are verified.

Do not introduce a remote image host unless the deployed origin is allowlisted in `next.config.ts` with a narrow `remotePatterns` entry. Do not use `<img>` for new portfolio content.

The resume should remain a directly downloadable PDF or a verified external URL. Display human-readable link text such as “Download résumé”; do not present a PDF as an image.

### Metadata and Search Discovery

| Artifact | Implementation |
|----------|----------------|
| Metadata | Static `Metadata` export in `layout.tsx` and page-level exports where necessary |
| Canonical URL | Set only after the final public production domain is verified |
| Open Graph/Twitter | Add valid title, description, canonical, and absolute image assets |
| Sitemap | Implement `src/app/sitemap.ts` using `MetadataRoute.Sitemap` |
| Robots | Implement `src/app/robots.ts` using `MetadataRoute.Robots` |
| Dynamic share image | Replace the placeholder `opengraph-image.tsx` only after a valid production URL and stable 1200×630 design are chosen |
| Structured person data | Add only verifiable Person/ProfilePage JSON-LD fields; do not fabricate job, credential, achievement, or repository facts |

The page metadata and file-based metadata APIs are server-only conventions in Next.js 16. A portfolio should use a static metadata object, not dynamic request APIs or database-backed SEO.

### Quality and Testing

| Tool | Recommended Version/Policy | Purpose |
|------|----------------------------|---------|
| ESLint | 9.39.5, exact ecosystem package alignment | Keep `eslint-config-next/core-web-vitals` and TypeScript rules |
| Next.js build | `npm run build` | Production rendering and framework route validation |
| TypeScript | `npx tsc --noEmit` as an explicit gate | Local and CI type verification |
| Playwright Test | Latest compatible release, added as dev dependency | Chromium, Firefox, and WebKit smoke tests, responsive screenshots, navigation, theme, keyboard, and contact-link checks |
| Browser accessibility review | Playwright assertions plus manual keyboard testing | Semantic structure, visible focus, theme contrast, and reduced motion |
| CI | GitHub Actions, optional after quality scripts stabilize | Run lint, type-check, build, and focused browser checks on pull requests |

No unit-test runner is necessary for a small static portfolio unless stateful utilities become significant. Add Vitest/React Testing Library only for isolated logic or components that become difficult to verify through browser tests.

### Infrastructure

| Area | Recommendation | Rationale |
|------|----------------|-----------|
| Package manager | npm | `package-lock.json` is already authoritative; do not mix Yarn, pnpm, or Bun lockfiles |
| Runtime | Node.js 20.9+; pin an active LTS in `.nvmrc` | Next.js 16 officially requires Node.js 20.9 or newer |
| Hosting | Vercel | Native fit for Next.js App Router and preview deployment workflow |
| Environment variables | None initially | The public portfolio requires no API secrets; introduce only verified deployment values |
| Contact | External mail link and verified social/profile links | The empty API route must not be presented as a functioning form |

## Alternatives Considered

| Category | Recommended | Alternative | Why Not |
|----------|-------------|-------------|---------|
| Framework | Next.js App Router | Pages Router, Astro, plain React SPA | Existing App Router is functional and modern; migration adds risk without portfolio requirements |
| React architecture | Server Components + narrow client islands | All-client components or global client provider | Loses static/SEO benefits and increases JavaScript |
| Styling | Tailwind 4 | Component CSS framework, CSS-in-JS, Sass | Adds dependencies and build/runtime cost; Tailwind is already integrated |
| Theme implementation | Native theme attribute + localStorage | `next-themes` or React context for every section | Existing requirement is simple; add a dependency only if theme lifecycle complexity proves necessary |
| Content management | Typed local data modules | Sanity, Contentful, custom CMS | No dynamic publishing requirement; CMS complexity is unjustified |
| Contact | Mailto + verified external links | Fake form or custom mail API | Project constraints prohibit a nonfunctional form or unverified backend |
| Testing | Playwright | Cypress or add-on component suite | Playwright covers modern multi-browser E2E and is standard for responsive browser verification |
| Animation | CSS plus native `IntersectionObserver` if needed | Framerate-heavy libraries or page-reveal suites | Recruiter content should prioritize clarity, accessibility, and speed |

## What Not to Use

- **Pages Router for new routes:** the application must preserve App Router.
- **TypeScript 7 migration during this milestone:** no requirement justifies the risk; Next.js 16 supports it separately, but the project has a working TypeScript 5 toolchain.
- **React 18 or unsupported Next.js/React combinations:** they undermine the current package alignment.
- **Tailwind 3/PostCSS conventions:** Tailwind 4 uses `@tailwindcss/postcss` and `@import "tailwindcss"`.
- **Remote Google font CSS or client-loaded font libraries:** use `next/font` or verified local assets.
- **A general-purpose state manager:** portfolio state is local and browser-scoped.
- **A component UI kit without a concrete accessibility/responsiveness gap:** it adds bundle and design consistency costs.
- **A backend, database, CMS, or contact form without a real requirement:** static content is faster and safer.
- **Third-party analytics that is not explicitly chosen:** avoid deployment delays and privacy/scope creep.
- **Fabricated metadata, Person fields, projects, credentials, dates, or external links:** only publish user-verifiable facts.

## Prescriptive Scripts

Keep the existing scripts and add verification scripts incrementally:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "typecheck": "tsc --noEmit",
    "test:e2e": "playwright test"
  }
}
```

Before production, do not enable `typescript.ignoreBuildErrors` or bypass route validation. The empty contact route and incomplete metadata routes must be fixed or removed, not masked.

## Version Confidence

| Area | Confidence | Reason |
|------|------------|--------|
| Next.js/React versions | HIGH | Verified in `package.json`, lockfile, and installed package tree |
| Tailwind versions | HIGH | Verified installed `tailwindcss@4.3.3` and `@tailwindcss/postcss@4.3.3` |
| TypeScript 5 policy | MEDIUM-HIGH | Installed and compatible; official Next.js 2026 docs also document TypeScript 7, but migration is out of scope |
| Node.js minimum | HIGH | Official Next.js installation documentation lists Node.js 20.9+ |
| Playwright recommendation | MEDIUM-HIGH | Official ecosystem choice for cross-browser E2E; not yet installed by the project |
| Vercel recommendation | HIGH | Project already identifies Vercel and Vercel provides direct Next.js deployment support |

## Sources

- Official Next.js installation and Node.js requirements: https://nextjs.org/docs/app/getting-started/installation
- Official Next.js Server and Client Components guidance: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Official Next.js Image Optimization guidance: https://nextjs.org/docs/app/getting-started/images
- Official Next.js metadata and OG-image guidance: https://nextjs.org/docs/app/getting-started/metadata-and-og-images
- Official Next.js `Metadata.generateMetadata`: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- Official Next.js sitemap convention: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
- Official Next.js robots convention: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
- Official Next.js ESLint configuration: https://nextjs.org/docs/app/api-reference/config/eslint
- Official Next.js TypeScript guidance: https://nextjs.org/docs/app/api-reference/config/typescript
- Official Tailwind CSS Next.js setup: https://tailwindcss.com/docs/installation/framework-guides/nextjs
- Official React 19 Server Components guidance: https://react.dev/reference/rsc/server-components
- Official Playwright Test setup: https://playwright.dev/docs/intro
- Official Vercel deployment guidance: https://vercel.com/docs/deployments
- MDN accessibility guidance: https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides
- Project evidence: `.planning/PROJECT.md`, `.planning/codebase/STACK.md`, `package.json`, `package-lock.json`
