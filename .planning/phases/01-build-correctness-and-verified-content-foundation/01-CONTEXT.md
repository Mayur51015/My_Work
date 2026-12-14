# Phase 1: Build Correctness and Verified Content Foundation - Context

**Gathered:** 2026-12-14
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 1 repairs build-blocking modules and establishes a verified, consistent content foundation for the existing Next.js portfolio. It covers the production build, canonical resume and profile links, verified identity and supporting facts, and removal or implementation of placeholders that belong to this release boundary.

Project filtering, full project case studies, responsive redesign, metadata implementation, and browser deployment validation remain in later phases.

</domain>

<decisions>
## Implementation Decisions

### Employment facts
- **D-01:** The resume PDF is the preferred source for employment titles and dates.
- **D-02:** Phase 1 includes only experience entries that are verified through the resume or another confirmed source.
- **D-03:** Unverified, conflicting, or unsupported experience entries must not be published in this phase.

### Route placeholders
- **D-04:** Remove the empty `src/app/api/contact/route.ts`; do not present a fake contact form or server endpoint.
- **D-05:** Remove the empty `src/app/opengraph-image.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts` now. These routes will be implemented in Phase 4 only after the canonical production origin is confirmed.
- **D-06:** Remove or implement every empty/disconnected source placeholder that can affect the release build.

### Resume and links
- **D-07:** `public/Mayur_Khandare_Resume.pdf` is the canonical resume asset.
- **D-08:** Contact actions in Phase 1 link to verified email, LinkedIn, and GitHub destinations.
- **D-09:** The existing email, LinkedIn, and GitHub URLs remain the source links until individually verified in browser checks.

### Portfolio data layout
- **D-10:** Create a typed static data module at `src/data/portfolio.ts`.
- **D-11:** Phase 1 data scope starts with identity, external profile links, resume path, and education.
- **D-12:** Components should consume the shared module where practical rather than retain duplicate literals for Phase 1 fields.

### the agent's Discretion
- Exact TypeScript types and export shape for `src/data/portfolio.ts`.
- Whether to remove zero-byte placeholders or replace them with focused implementations that serve active components.
- Build-safe sequencing and implementation details that preserve existing visible behavior.

</decisions>

<specifics>
## Specific Ideas

- Verified content should replace generic or inconsistent copy rather than remain as placeholders.
- The resume filename should stay concise and recognizable in URLs and UI text.
- Contact should remain honest and static: email, LinkedIn, and GitHub actions are sufficient for this phase.

</specifics>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase and requirements
- `.planning/ROADMAP.md` — Phase 1 goal, dependencies, success criteria, and scope boundary.
- `.planning/REQUIREMENTS.md` — Phase 1 requirement IDs and verified-content constraints.
- `.planning/PROJECT.md` — core value, validated existing capabilities, active scope, and out-of-scope boundaries.

### Codebase evidence
- `.planning/codebase/CONCERNS.md` — confirmed build blockers, placeholder files, and fragile areas.
- `.planning/codebase/STACK.md` — framework, TypeScript, build, and package constraints.
- `.planning/codebase/ARCHITECTURE.md` — existing route and component boundaries.

### Asset evidence
- `public/Mayur_Khandare_Resume.pdf` — preferred canonical resume source.
- `public/resume.pdf` — duplicate to audit against the canonical resume before removal.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `src/components/Hero.tsx` — identity, resume, profile, and primary contact actions.
- `src/components/Experience.tsx` — existing experience presentation and interaction patterns.
- `src/components/Education.tsx` — existing education presentation.
- `src/components/Contact.tsx` — existing external contact destinations.
- `src/components/Icons.tsx` — reusable icon components.

### Established Patterns
- Next.js App Router static composition under `src/app/page.tsx`.
- Section components are reusable presentation boundaries.
- Public assets are referenced by stable `/`-prefixed URLs.
- TypeScript and the `@/*` source alias are already established.

### Integration Points
- `src/app/page.tsx` renders the section composition.
- `src/app/layout.tsx` owns document metadata and theme bootstrap.
- `src/components/` consumes public assets and profile destinations.
- `src/app/api/contact/route.ts` and metadata placeholders should be removed or implemented only at their phase boundaries.

</code_context>

<deferred>
## Deferred Ideas

- Project filtering and project case studies — Phase 2.
- Responsive navigation and theme accessibility refinements — Phase 3.
- Sitemap, robots, and Open Graph implementation — Phase 4.
- Browser smoke automation and Vercel deployment validation — Phase 5.
- None of the discussed route/contact choices are deferred beyond their stated phase boundaries.

</deferred>

---
*Phase: 01-build-correctness-and-verified-content-foundation*
*Context gathered: 2026-12-14*
