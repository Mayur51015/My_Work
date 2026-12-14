# Mayur Khandare Developer Portfolio

## What This Is

This is a brownfield modernization of Mayur Khandare's existing Next.js developer portfolio. The project presents Mayur as a Full-Stack Developer and Computer Engineering student with verified projects, open-source work, experience, education, certifications, and contact links in a recruiter-friendly, production-ready website.

The implementation will preserve the existing Next.js App Router architecture and working functionality while improving content accuracy, visual quality, responsive behavior, accessibility, SEO, and deployment readiness.

## Core Value

Communicate Mayur's real engineering capabilities and verified development work clearly enough to earn recruiter and hiring-manager attention.

## Requirements

### Validated

- ✓ Existing single-page Next.js App Router portfolio route — existing
- ✓ Existing Hero, About, Skills, Experience, Education, Open Source, Certifications, and Contact sections — existing
- ✓ Existing responsive desktop/mobile navigation with theme support — existing
- ✓ Existing profile image and resume PDF assets — existing
- ✓ Existing project imagery assets — existing
- ✓ Existing light/dark theme implementation — existing
- ✓ Existing TypeScript, React, Tailwind CSS, ESLint, and npm configuration — existing

### Active

- [ ] Repair production build blockers and incomplete framework route modules.
- [ ] Establish accurate professional identity and human-written portfolio content.
- [ ] Modernize the visual system for a clean, minimal, responsive recruiter-facing design.
- [ ] Add a prominent Projects section with only verified repositories and live demos.
- [ ] Improve experience and open-source presentation with accurate roles, dates, and descriptions.
- [ ] Verify education, certifications, achievements, and external profile links.
- [ ] Add production SEO metadata, sitemap, robots, favicon, and Open Graph output.
- [ ] Improve navigation behavior, active-section highlighting, accessibility, and reduced-motion support.
- [ ] Improve profile, project, and resume asset delivery and remove unused duplicates.
- [ ] Add a reliable contact experience without a fake working form.
- [ ] Establish lint, build, and browser-level quality checks before deployment.
- [ ] Document deployment configuration and validate the Vercel production build.

### Out of Scope

- Replacing the Next.js implementation with another framework — the existing stack is suitable and should be preserved.
- Fabricating employment dates, project functionality, repository links, deployment URLs, contribution statistics, certificate IDs, or verification links — only verified information may be published.
- Adding a fake contact form or unverified backend mail integration — contact functionality must be real or limited to external mail links.
- Building a custom CMS or admin dashboard — not needed for the current portfolio scope.
- Adding backend application services unrelated to portfolio presentation — not required for a static recruiter-facing site.
- Rebuilding the project as a generic template — preserve Mayur's identity and existing working features.

## Context

The repository is a Next.js 16.3.5 App Router project using React 19.2.8, TypeScript 5, Tailwind CSS 4, ESLint 9, and npm. The active home route is composed in `src/app/page.tsx` from section components in `src/components/`.

The codebase map identified several known quality issues: `src/app/api/contact/route.ts` is empty and prevents production TypeScript validation, while `src/app/opengraph-image.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts` are incomplete placeholders. Several other source placeholders remain disconnected from the active implementation. No automated test suite or CI workflow exists.

The project already contains profile, resume, and project assets. Employment dates and some profile details may conflict across source material; inconsistent dates must be confirmed before publishing.

## Constraints

- **Tech stack**: Preserve the existing Next.js App Router, React, TypeScript, and Tailwind CSS implementation.
- **Content accuracy**: Do not publish unverified job history, dates, repository links, project features, deployment URLs, certificate IDs, or contribution counts.
- **Contact behavior**: Do not present a nonfunctional contact form as working.
- **Framework conventions**: Changes must follow the installed Next.js 16 and bundled framework guidance.
- **Responsive UX**: Preserve and improve mobile, tablet, laptop, and desktop behavior.
- **Accessibility**: Use semantic HTML, keyboard-operable controls, visible focus states, and reduced-motion support.
- **Performance**: Favor static rendering, optimized assets, lazy loading, and minimal dependencies.
- **Deployment**: Keep the result compatible with Vercel and verify a successful production build.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Preserve the existing Next.js implementation | It is already a modern App Router site and the request explicitly prioritizes brownfield modernization | — Pending |
| Separate verified content from source conflicts | Inconsistent employment dates and profile sources require user confirmation before publication | — Pending |
| Prioritize build correctness before visual expansion | The repository currently has an empty API route that blocks production build validation | — Pending |
| Use existing assets where suitable | Profile, resume, and project images already exist and are more reliable than fabricated replacements | — Pending |
| Centralize static portfolio profile data if needed | It reduces duplicated links and makes verified content easier to maintain | — Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? Move to Out of Scope with reason.
2. Requirements validated? Move to Validated with phase reference.
3. New requirements emerged? Add to Active.
4. Decisions to log? Add to Key Decisions.
5. "What This Is" still accurate? Update if drifted.

**After each milestone** (via `/gsd-complete-milestone`):
1. Review all sections.
2. Check whether the Core Value is still the right priority.
3. Audit Out of Scope reasons.
4. Update Context with current state.

---
*Last updated: 2026-12-14 after brownfield project initialization*
