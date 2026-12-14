# Project Research Summary

**Project:** Mayur Khandare Developer Portfolio
**Domain:** Recruiter-facing Next.js developer portfolio; brownfield modernization
**Researched:** 2026-12-14
**Confidence:** HIGH

## Executive Summary

This is a static-first, recruiter-facing portfolio that should preserve the existing Next.js 16 App Router implementation rather than migrate frameworks or add backend infrastructure. The recommended approach is to repair build-blocking route placeholders first, verify and centralize Mayur's professional facts, then improve the Projects and supporting sections, accessibility, assets, metadata, and browser-quality gates. The existing Next.js, React, TypeScript, Tailwind, npm, and Vercel stack is modern and suitable; unnecessary CMS, state, UI, animation, API, and analytics dependencies should remain out of scope.

The highest-risk work is credibility: employment dates, repository links, live demos, education, certificates, and profile claims must be verified before publication. The second major risk is release correctness: empty App Router modules, incomplete metadata routes, theme hydration behavior, image delivery, navigation, and motion handling can break builds or recruiter trust. The roadmap should therefore establish build and content correctness before visual expansion, then add recruiter evidence and production verification.

## Existing-System Constraints

- Preserve Next.js 16.3.5 App Router, React 19.2.8, TypeScript 5.9.3, Tailwind CSS 4.3.3, npm, and the active `src/app/page.tsx` section composition.
- Keep the home route static or mostly static; do not introduce a database, CMS, authentication, custom backend, or general-purpose state manager.
- Only publish verified job history, dates, projects, repository/demo links, certificate details, achievements, and profile links.
- Do not ship a fake contact form or an unverified contact API; use mailto and confirmed external links.
- Preserve responsive desktop/mobile behavior and improve semantic HTML, keyboard access, focus, contrast, theme behavior, and reduced-motion support.
- Favor optimized local assets, static metadata, minimal JavaScript, Vercel-compatible deployment, and a successful clean production build.
- Repair known blockers: empty `src/app/api/contact/route.ts`, incomplete `opengraph-image.tsx`, `robots.ts`, and `sitemap.ts`, plus any remaining disconnected placeholders.

## Key Findings

### Recommended Stack

Keep the installed framework versions and package manager. Use Node.js 20.9 or newer, Next.js Server Components for static content, narrow `"use client"` islands for browser behavior, and `next/image`/`next/font` for local assets and fonts. Use Playwright only as the browser/E2E verification tool. Do not enable build error bypasses or upgrade TypeScript 7 as part of this milestone.

**Core technologies:**
- **Next.js 16.3.5** — App Router, static rendering, metadata, route conventions — already installed and the best fit for this brownfield project.
- **React 19.2.8 / React DOM 19.2.8** — component runtime — preserve framework-version alignment.
- **TypeScript 5.9.3** — type and route-module correctness — stable, installed, and sufficient for scope.
- **Tailwind CSS 4.3.3 / `@tailwindcss/postcss`** — responsive visual system — retain existing integration and centralize tokens.
- **npm / `package-lock.json`** — reproducible dependency installation — do not mix package managers.
- **Vercel** — preview and production hosting — direct fit for App Router and static portfolio delivery.
- **Playwright** — cross-browser and responsive smoke verification — add after initial lint/build scripts stabilize.

### Feature Table Stakes, Differentiators, and Anti-Features

**Table stakes:**
- Clear identity and role headline; concise About copy; prominent verified Projects.
- Resume download, evidence-based skills, verified Experience, Education, Open Source, and Certifications.
- Working external contact actions; semantic structure; keyboard accessibility; responsive navigation.
- Light/dark theme with no content loss; reduced-motion support; optimized assets.
- Production metadata, canonical URL, favicon/social preview, sitemap, robots, and successful build/lint gates.

**Differentiators:**
- Impact-first project case studies with problem, contribution, architecture decisions, verification, and outcomes.
- Reproducible live demos and verified architecture snapshots or metrics where evidence exists.
- Recruiter-friendly PDF/web/link consistency and deliberate, restrained interaction polish.
- Browser-level quality evidence and concise deployment documentation.

**Anti-features:**
- Fake contact forms or backend mail integrations.
- Invented titles, dates, metrics, certificates, repository claims, or demo availability.
- GitHub statistics as a personal-source-of-truth, CMS/admin features, accounts, live chat, proficiency ratings, heavy animation, or redundant pages.

### Architecture Approach

Keep `/` as a server-rendered composition of semantic section components, with verified static content centralized only if useful in a typed `src/data/portfolio.ts`. Isolate theme, navigation, active-section, and reveal behavior behind small client boundaries. Implement metadata and discovery routes in App Router conventions, use `next/image` and static local assets, and keep external actions as ordinary links. Delete or implement every convention-named placeholder; do not mark broad sections or the root page as client code.

**Major components:**
1. **Root layout** — document shell, metadata, fonts, theme bootstrap.
2. **Home page / section components** — static recruiter-facing content composition.
3. **Portfolio data module** — verified, shared names, links, resume, projects, and credentials.
4. **Navigation/theme clients** — responsive menu, active section, theme persistence, motion-safe behavior.
5. **Metadata/asset routes** — canonical metadata, sitemap, robots, icon, social image, and optimized media.

### Critical Pitfalls and Mitigations

1. **Empty route modules block builds** — delete unused placeholders or provide valid exports; run lint, type-check, and clean production builds.
2. **Unverified or fabricated claims destroy credibility** — require source confirmation for all identity, role, date, repository, certificate, and metric fields.
3. **Theme initialization drifts or flashes** — centralize local-storage/data-theme state and test stored/system themes, reloads, and cross-tab changes.
4. **Image/font/accessibility regressions hurt quality** — use `next/image`, intrinsic sizes, self-hosted fonts or verified local assets, semantic markup, focus, contrast, and reduced motion.
5. **No CI or browser verification allows regressions** — add Playwright after a baseline, then gate lint/build/browser smoke checks.

## Implications for Roadmap

### Phase 1: Build Correctness and Verified Content Foundation

**Rationale:** Empty modules and unverified content are release blockers. Both must be resolved before visual and metadata work to prevent downstream rework.

**Delivers:** Clean lint/type/build status; canonical verified profile data; current resume; confirmed external links; no fake contact route or disconnected placeholders.

**Addresses:** Identity, About, Skills, Experience, Education, Open Source, Certifications, contact, and resume consistency.

**Avoids:** Pitfalls 1-2 and 7; establishes a safe content source of truth.

### Phase 2: Recruiter Evidence and Static Architecture

**Rationale:** Recruiters assess actual work before visual polish. The Projects section and supporting evidence depend on verified data and static component/data boundaries.

**Delivers:** Verified Projects cards, stable repositories/live demos, server-rendered sections, centralized typed portfolio data, and normalized local media/PDF assets.

**Uses:** Existing App Router, Server Components, `next/image`, and local static data.

**Avoids:** Claim-only cards, fabricated outcomes, duplicate profile data, and unnecessary backend complexity.

### Phase 3: Responsive Interaction and Accessibility

**Rationale:** Navigation, theme, responsive layout, and motion are cross-cutting improvements that should sit on stable content and avoid being coupled to every page section.

**Delivers:** Refined navigation and active-section behavior, mobile menu focus handling, theme consistency, visible focus, contrast, and reduced-motion behavior.

**Avoids:** Pitfalls 3, 5, 6, and 9.

### Phase 4: Production Discovery and Asset Polish

**Rationale:** Metadata and final asset delivery depend on a verified domain and stable canonical content.

**Delivers:** Canonical metadata, favicon, sitemap, robots, Open Graph image, optimized images/fonts, duplicate removal, and a single resume PDF.

**Avoids:** Pitfalls 4 and 8.

### Phase 5: Browser Quality and Deployment

**Rationale:** Release readiness requires clean-host and preview testing against the same production build the user will receive.

**Delivers:** Playwright smoke coverage, CI lint/type/build/browser gates, preview and Vercel validation, link checks, and deployment documentation.

**Avoids:** Pitfalls 10-12.

### Phase Ordering Rationale

- Build correctness and content verification are prerequisites for every visible and discoverability feature.
- Projects and supporting evidence should precede visual expansion because content determines layout and credibility.
- Cross-cutting navigation, theme, and accessibility require stable section structure.
- Metadata should follow final domain/content decisions to keep canonical URLs and claims consistent.
- Browser and deployment validation must be last against the production build.

### Research Flags

**Needs deeper planning/research:**
- **Phase 1:** Confirm source conflicts and obtain verified employment, education, certificate, project, and canonical resume facts.
- **Phase 3:** Test exact theme implementation and mobile-menu behavior in-browser; neither can be accepted by static inspection alone.
- **Phase 5:** Confirm final Vercel settings and canonical production domain before CI and preview configuration.

**Standard patterns; skip additional research:**
- **Phase 2:** Next.js static composition and `next/image` conventions are established.
- **Phase 4:** Next.js metadata, sitemap, robots, and static social-image conventions are well documented.
- **Phase 5:** `npm ci`, lint, build, and Playwright smoke gates are standard for this stack.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Installed versions and package lock are direct evidence; recommendations align with official Next.js/Tailwind guidance. |
| Features | HIGH | Explicit project requirements and recruiter-oriented content model are specific and internally consistent. |
| Architecture | MEDIUM-HIGH | Official Next.js patterns plus direct repository structure; exact component behavior still needs browser inspection. |
| Pitfalls | HIGH | Several blockers are confirmed in repository evidence; remaining concerns are standard and directly traceable. |

**Overall confidence:** HIGH

### Gaps to Address

- Final production domain and canonical origin.
- Mayur-verified target role, professional summary, employment dates/roles, education, project outcomes, certificates, and public profile URLs.
- Current canonical resume selection and duplicate asset cleanup.
- Exact project repository and live-demo availability.
- Existing theme and mobile-navigation browser behavior under stored/system themes and keyboard use.
- Whether Vercel will use native Next.js deployment or static export; this must precede deployment configuration.

## Sources

### Primary
- `.planning/PROJECT.md` — scope, constraints, active requirements, existing-state and content risks.
- `.planning/research/STACK.md` — framework and tool recommendations, version decisions, deployment and testing guidance.
- `.planning/research/FEATURES.md` — recruiter information model, MVP feature set, differentiators, and anti-features.
- `.planning/research/ARCHITECTURE.md` — App Router component boundaries, static rendering, metadata, navigation, and testing architecture.
- `.planning/research/PITFALLS.md` — confirmed blockers and mitigation/verification plans.

### Official References
- Next.js installation, Server/Client Components, metadata, image, font, sitemap, robots, testing, and deployment documentation.
- Tailwind CSS Next.js setup and React 19 Server Components guidance.
- Playwright Test setup, MDN accessibility guidance, and Vercel deployment documentation.

---
*Research completed: 2026-12-14*
*Ready for roadmap: yes*
