# Phase 1: Build Correctness and Verified Content Foundation — Research

**Researched:** 2026-12-14  
**Domain:** Next.js App Router build correctness and source-backed portfolio content  
**Confidence:** MEDIUM

<user_constraints>
## User Constraints (from CONTEXT.md)

Source for the following verbatim decisions and scope: [CITED: `.planning/phases/01-build-correctness-and-verified-content-foundation/01-CONTEXT.md`].

### Locked Decisions

#### Employment facts
- **D-01:** The resume PDF is the preferred source for employment titles and dates.
- **D-02:** Phase 1 includes only experience entries that are verified through the resume or another confirmed source.
- **D-03:** Unverified, conflicting, or unsupported experience entries must not be published in this phase.

#### Route placeholders
- **D-04:** Remove the empty `src/app/api/contact/route.ts`; do not present a fake contact form or server endpoint.
- **D-05:** Remove the empty `src/app/opengraph-image.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts` now. These routes will be implemented in Phase 4 only after the canonical production origin is confirmed.
- **D-06:** Remove or implement every empty/disconnected source placeholder that can affect the release build.

#### Resume and links
- **D-07:** `public/Mayur_Khandare_Resume.pdf` is the canonical resume asset.
- **D-08:** Contact actions in Phase 1 link to verified email, LinkedIn, and GitHub destinations.
- **D-09:** The existing email, LinkedIn, and GitHub URLs remain the source links until individually verified in browser checks.

#### Portfolio data layout
- **D-10:** Create a typed static data module at `src/data/portfolio.ts`.
- **D-11:** Phase 1 data scope starts with identity, external profile links, resume path, and education.
- **D-12:** Components should consume the shared module where practical rather than retain duplicate literals for Phase 1 fields.

### the agent's Discretion
- Exact TypeScript types and export shape for `src/data/portfolio.ts`.
- Whether to remove zero-byte placeholders or replace them with focused implementations that serve active components.
- Build-safe sequencing and implementation details that preserve existing visible behavior.

### Deferred Ideas (OUT OF SCOPE)
- Project filtering and project case studies — Phase 2.
- Responsive navigation and theme accessibility refinements — Phase 3.
- Sitemap, robots, and Open Graph implementation — Phase 4.
- Browser smoke automation and Vercel deployment validation — Phase 5.
- None of the discussed route/contact choices are deferred beyond their stated phase boundaries.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| BLD-01 | The production build completes successfully without route-module or TypeScript failures. | Baseline build reproduced `TS2306` from the zero-byte contact route; remove empty route and metadata stubs, then rerun `npm run build`. [VERIFIED: build output; repository source] |
| BLD-03 | The existing Next.js App Router, React, TypeScript, Tailwind CSS, and npm stack is preserved. | Existing package manifest, lockfile, App Router structure, and locked project decision identify the stack; no new dependencies are needed. [VERIFIED: `package.json`, `package-lock.json`, `src/app/`; CITED: `.planning/PROJECT.md`] |
| BLD-04 | Empty or disconnected placeholder modules are removed or implemented before release. | Eight zero-byte source files were found; implement `src/data/portfolio.ts`, remove the explicitly deferred empty route files and unreferenced placeholders. [VERIFIED: repository scan; CITED: Phase 1 CONTEXT.md] |
| CONT-01 | The Hero clearly identifies Mayur Khandare as a Full-Stack Developer and Computer Engineering student. | Resume identifies Mayur Khandare and an aspiring computer-engineering identity, and describes full-stack experience; use the required positioning without strengthening it into unsupported seniority or credentials. [VERIFIED: canonical resume PDF; CITED: `.planning/REQUIREMENTS.md`] |
| CONT-02 | The About section gives a concise, human-written summary of Mayur's background and interests. | Resume supports computer engineering studies, software/full-stack experience, and technical interests; omit unsupported freelance/open-source-program claims unless separately confirmed. [VERIFIED: canonical resume PDF; repository source] |
| CONT-04 | Every published role, date, project, repository, demo, certificate, achievement, and metric is verified. | Resume is the preferred evidence for Phase 1 employment; remove or hold entries without another confirmed source and do not infer project, link, or metric details. [CITED: Phase 1 CONTEXT.md; VERIFIED: canonical resume PDF] |
| CONT-05 | Source conflicts for employment dates and profile claims are resolved before publication. | Resume and current experience/education components conflict on some titles, organization strings, degree wording, and education period; plan human confirmation for unresolved claims. [VERIFIED: resume PDF and current components] |
| EVD-01 | Experience is presented by role, organization, verified dates, and concise responsibilities or impact. | The resume supports two internship entries with titles, dates, organization names, and short task descriptions; use its exact wording as the source baseline. [VERIFIED: canonical resume PDF] |
| EVD-03 | Education displays B.Tech Computer Engineering, Zeal College of Engineering and Research, SPPU, and verified duration. | Resume supports Zeal College, Computer Engineering, and 2024–Present, but says “Bachelor of Engineering” and does not state SPPU or a 2028 end date; require confirmation before asserting the conflicting fields. [VERIFIED: canonical resume PDF; CITED: `.planning/REQUIREMENTS.md`] |
| EVD-05 | GitHub and LinkedIn profile links are centralized and verified. | Hero, Contact, Navbar, and Footer repeat destinations; centralize them, then verify each intended destination in the required browser check before calling it verified. [VERIFIED: repository search; CITED: Phase 1 CONTEXT.md] |
| AST-01 | The canonical current resume PDF is downloadable and documented in the UI. | The canonical PDF exists and Hero links to its root-relative path; verify actual browser download/open behavior after the build passes. [VERIFIED: file/hash and `Hero.tsx`; CITED: Phase 1 CONTEXT.md] |
| AST-04 | Contact actions use verified email, LinkedIn, and GitHub destinations. | Existing actions are in Hero and Contact; use shared data and preserve only destinations that pass the explicit browser identity check. [VERIFIED: repository source; CITED: Phase 1 CONTEXT.md] |
| AST-05 | No fake contact form or unverified contact API is presented to users. | Contact is currently external links only, while the API route is empty; remove the route and do not add server mail functionality. [VERIFIED: `Contact.tsx`, zero-byte route; CITED: Phase 1 CONTEXT.md] |
</phase_requirements>

## Summary

The release blocker is confirmed, not hypothetical: `npm run build` compiles the app, then TypeScript fails with `TS2306` because `src/app/api/contact/route.ts` is an empty file. The same run warns about the empty Open Graph, robots, and sitemap special files. `npm run lint` currently passes. [VERIFIED: local `npm run build` and `npm run lint`, 2026-12-14]

Preserve the current App Router and static single-page composition. Remove the empty contact route and the three empty metadata route files as Phase 1 decisions require; implement the already-selected typed `src/data/portfolio.ts`, and remove the other unused zero-byte placeholders. Source the two publishable internship entries from the canonical resume, reconcile the degree-name/date/university conflicts before presenting education, centralize profile and resume values, and retain the contact experience as plain links. No new package, API, CMS, or project showcase belongs in this phase. [CITED: Phase 1 CONTEXT.md; VERIFIED: repository source and canonical resume PDF]

**Primary recommendation:** Resolve the TypeScript failure by deleting the empty contact route—not by inventing a handler—then remove/implement all eight zero-byte source placeholders, centralize only source-backed Phase 1 content, and run lint/build plus explicit human evidence/link checks. [CITED: Phase 1 CONTEXT.md; VERIFIED: build output and repository scan]

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Home-page and section composition | Frontend Server (Next.js App Router) | Browser / Client | `src/app/page.tsx` composes the section components under the root layout; client components supply existing browser behavior. [VERIFIED: `src/app/page.tsx`, `src/app/layout.tsx`] |
| Canonical identity, education, experience, and profile values | Frontend Server (static source module) | Browser / Client | Keep editable source-of-truth data in `src/data/portfolio.ts`; presentation components render the selected values without an API or database. [CITED: Phase 1 CONTEXT.md; VERIFIED: repository architecture] |
| Contact actions | Browser / Client | — | Email and external profile anchors are direct user-initiated links; no server mail/API is in scope. [VERIFIED: `src/components/Contact.tsx`; CITED: Phase 1 CONTEXT.md] |
| Resume download/open | CDN / Static | Browser / Client | The canonical PDF is served from `public/` at a root-relative URL and linked from the Hero. [VERIFIED: `public/Mayur_Khandare_Resume.pdf`, `src/components/Hero.tsx`] |

## Standard Stack

### Core

| Library / tool | Version in this checkout | Purpose | Why Standard |
|----------------|--------------------------|---------|--------------|
| Next.js | 16.3.5 | App Router, build, static asset serving | Existing framework is locked for preservation; the installed package and bundled documentation are present. [VERIFIED: `npm ls --depth=0`; CITED: `.planning/PROJECT.md`] |
| React / React DOM | 19.2.8 | Section rendering and existing client behavior | Existing runtime dependencies; no replacement is needed for this content/build phase. [VERIFIED: `npm ls --depth=0`; `package.json`] |
| TypeScript | 5.9.3 resolved (`^5` manifest range) | Typed static data and framework checks | Strict checking and `@/*` alias are already configured; preserve them. [VERIFIED: `npm ls --depth=0`, `tsconfig.json`] |
| Tailwind CSS / `@tailwindcss/postcss` | 4.3.3 resolved | Existing UI styling | Preserve the installed styling setup; Phase 1 should avoid redesign or styling-framework changes. [VERIFIED: `npm ls --depth=0`, `postcss.config.mjs`] |
| ESLint / `eslint-config-next` | 9.39.5 / 16.3.5 | Existing lint gate | `npm run lint` runs the configured ESLint command and passes at baseline. [VERIFIED: `npm ls --depth=0`, local lint run] |
| Node.js / npm | 22.17.0 / 10.9.2 in this environment | Execute package scripts | Both are available locally and the existing npm build/lint scripts execute. No project Node version pin was found. [VERIFIED: local version commands; CITED: `.planning/codebase/STACK.md`] |

### Supporting

| Tool | Version | Purpose | When to Use |
|------|---------|---------|-------------|
| npm scripts | `build`, `lint`, `dev`, `start` | Existing build and validation commands | Use `npm run lint` and `npm run build` for Phase 1 gates; do not add a test runner only to validate this small static-data change. [VERIFIED: `package.json`, `.planning/codebase/TESTING.md`] |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Existing App Router and static module | Framework migration, CMS, contact backend, or new data package | These conflict with locked project constraints or exceed the static verified-content need; do not introduce them in Phase 1. [CITED: `.planning/PROJECT.md`, Phase 1 CONTEXT.md] |

**Installation:** None. No external package is recommended or required for this phase. [VERIFIED: scope and existing package manifest]

**Version verification:** Versions above are the resolved local versions from `npm ls --depth=0` and the manifest/lockfile, not a recommendation to upgrade. Keep `package-lock.json` authoritative and do not alter dependencies for Phase 1. [VERIFIED: `npm ls --depth=0`, `package.json`, `package-lock.json`]

## Architecture Patterns

### System Architecture Diagram

```text
Static resume + confirmed profile/education/experience facts
                         |
                         v
             src/data/portfolio.ts
                /      |       \
               v       v        v
             Hero     About   Experience / Education
               \       |        /
                \      v       /
              Contact / Navbar / Footer
                 (shared profile destinations)
                         |
            +------------+--------------+
            |                           |
            v                           v
     root-relative PDF             mailto / HTTPS links
     from public/                  (no server contact API)
```

The route composition already exists; the change is a data ownership and cleanup pass, not a new navigation or page architecture. [VERIFIED: `src/app/page.tsx`, `src/components/`, `public/`]

### Recommended Project Structure

```text
src/
├── app/
│   ├── layout.tsx          # Existing shell/metadata/theme; keep Phase 4 metadata routes deferred
│   └── page.tsx            # Existing single-page composition
├── components/
│   ├── Hero.tsx            # Read identity, links, and resume path from shared data
│   ├── About.tsx           # Read concise source-backed summary
│   ├── Experience.tsx      # Render only confirmed Phase 1 entries
│   ├── Education.tsx       # Render only resolved education facts
│   └── Contact.tsx         # Render shared email/profile destinations
└── data/
    └── portfolio.ts        # Typed, static Phase 1 source of truth
```

Keep the existing components and import alias. Navbar and Footer also repeat social URLs, so include them in the link-centralization pass where practical. Do not create a new global data framework or add project data that belongs to Phase 2. [VERIFIED: repository search and `tsconfig.json`; CITED: Phase 1 CONTEXT.md]

### Pattern 1: Typed, Static Source of Truth

**What:** Export a small typed object for profile identity, verified contact destinations, canonical resume path, education, and resume-supported experience. [CITED: Phase 1 CONTEXT.md; VERIFIED: canonical resume PDF]

**When to use:** Use for Phase 1 fields now duplicated across several components; leave unrelated content component-local unless later requirements establish a genuinely shared need. [VERIFIED: source search; CITED: `.planning/codebase/ARCHITECTURE.md`]

**Example:**

```typescript
interface PortfolioData {
  identity: {
    name: string;
    headline: string;
    summary: string;
  };
  links: {
    email: string;
    github: string;
    linkedin: string;
  };
  resumePath: string;
  education: {
    degree: string;
    institution: string;
    period: string;
  };
}

export const portfolio = {
  identity: {
    name: "Mayur Khandare",
    headline: "Full-Stack Developer · Computer Engineering student",
    summary: "Computer engineering student with software and full-stack development experience.",
  },
  links: {
    email: "mailto:<confirm existing address>",
    github: "<confirm existing GitHub URL>",
    linkedin: "<confirm existing LinkedIn URL>",
  },
  resumePath: "/Mayur_Khandare_Resume.pdf",
  education: {
    degree: "<use confirmed award wording>",
    institution: "Zeal College of Engineering and Research, Pune",
    period: "<use confirmed period>",
  },
} satisfies PortfolioData;
```

The identity and resume path are supported by the resume and locked requirement; link and education placeholders are deliberately not claims and must be replaced only after the listed checks. The resume calls the degree “Bachelor of Engineering in Computer Engineering” and gives “2024 – Present,” so do not silently substitute B.Tech, SPPU, or 2028. [VERIFIED: canonical resume PDF; CITED: `.planning/REQUIREMENTS.md`, Phase 1 CONTEXT.md]

**Component use:** Import only the required fields in each component and preserve existing JSX/presentation. Because components already use `"use client"`, static imports do not require a fetch layer or client state. [VERIFIED: `Hero.tsx`, `About.tsx`, `Experience.tsx`, `Education.tsx`, `Contact.tsx`]

### Pattern 2: Remove Unneeded App Router Special Files, Defer Their Feature

Next.js defines `route.ts` as a Route Handler convention with named HTTP method exports; its metadata file conventions recognize sitemap, robots, and Open Graph files. Phase decisions explicitly remove these empty files now and defer metadata behavior until Phase 4, so do not implement a fake handler or premature SEO output in this phase. [CITED: https://nextjs.org/docs/app/api-reference/file-conventions/route; https://nextjs.org/docs/app/api-reference/file-conventions/metadata; Phase 1 CONTEXT.md]

### Anti-Patterns to Avoid

- **Add an empty or no-op `POST` just to satisfy TypeScript:** It would create an endpoint the user explicitly chose not to expose; delete the empty contact route. [CITED: Phase 1 CONTEXT.md; VERIFIED: baseline build output]
- **Populate sitemap/robots/OG with a guessed production host:** Production origin is unresolved and those implementations belong to Phase 4. [CITED: Phase 1 CONTEXT.md, `.planning/STATE.md`]
- **Keep duplicate hard-coded profile values:** Hero, Contact, Navbar, and Footer contain repeated values; centralize the phase fields, while requiring a browser identity check before labeling URLs verified. [VERIFIED: repository search; CITED: Phase 1 CONTEXT.md]
- **“Fix” build output under `.next/`:** The reported validators are generated; change source files and rerun Next.js build/type generation instead. [VERIFIED: build output and `tsconfig.json`; CITED: Next.js route documentation]

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Contact delivery | A custom mail endpoint, fake form, or unverified provider integration | Existing `mailto:` plus confirmed LinkedIn/GitHub links | The project explicitly excludes fake contact infrastructure and has no configured service or secrets. [CITED: `.planning/PROJECT.md`, Phase 1 CONTEXT.md; VERIFIED: `Contact.tsx`] |
| Portfolio data persistence | CMS, API, database, or runtime fetch layer for a few fixed facts | Typed static `src/data/portfolio.ts` | Current app is static and Phase 1 data has no dynamic source requirement. [CITED: `.planning/codebase/ARCHITECTURE.md`, Phase 1 CONTEXT.md] |
| Framework validation | Custom route validator to mask empty modules | Next.js `npm run build` and existing `npm run lint` | The reproduced failure is an invalid empty source module; framework build is the required integration/type check. [VERIFIED: `package.json`, local build/lint run] |

**Key insight:** The observed defect is incomplete source, not a missing abstraction. Removing the unwanted API and metadata files plus implementing one static typed data module resolves scope without adding runtime services or packages. [VERIFIED: repository scan/build; CITED: Phase 1 CONTEXT.md]

## Common Pitfalls

### Pitfall 1: Replacing the Empty Contact Route with a Fake Handler

**What goes wrong:** Build may stop reporting the empty-module error, but a new endpoint contradicts the locked static-contact decision.  
**Why it happens:** Treating the first TypeScript error as an instruction to preserve the route file.  
**How to avoid:** Delete `src/app/api/contact/route.ts` and keep Contact as direct links. Next.js route handlers are named method exports, but this phase does not need one. [CITED: official route docs URL above; Phase 1 CONTEXT.md]  
**Warning signs:** `/api/contact` appears in UI/code, or the route has a no-op `POST`. [VERIFIED: route and Contact source]

### Pitfall 2: Publishing Current Component Data as “Verified”

**What goes wrong:** `Experience.tsx` currently lists nine entries, while the preferred resume source supports two internships; the current component also differs in some role/company wording. [VERIFIED: `Experience.tsx`, canonical resume PDF]  
**Why it happens:** Confusing code presence with factual confirmation.  
**How to avoid:** Use the resume’s exact organization/title/date wording for Tantrata Solutions Pvt. Ltd. (Web Development Intern, June–July 2025) and Omegasoft Technology (Full-Stack Development Intern, January–February 2026); add other entries only with a confirmed source. [VERIFIED: canonical resume PDF; CITED: Phase 1 CONTEXT.md]  
**Warning signs:** Freelance, NSOC, NexFellow, SWOC, Webwide, Elite Coders, AAA Tech, or other unsupported entries remain without documented source evidence. [VERIFIED: `Experience.tsx`; resume PDF]

### Pitfall 3: Quietly Reconciling Education by Guessing

**What goes wrong:** The resume says “Bachelor of Engineering in Computer Engineering,” Zeal College, “2024 – Present”; Education.tsx says B.Tech, 2024–2028 and SPPU, while EVD-03 specifies B.Tech and SPPU. [VERIFIED: canonical resume PDF, `Education.tsx`; CITED: `.planning/REQUIREMENTS.md`]  
**Why it happens:** Similar degree labels and a desired completion date can look interchangeable.  
**How to avoid:** Add a human confirmation checkpoint for exact degree award wording, university affiliation, and expected end date. Until confirmed, publish only the exact resume-backed details and leave disputed details out; do not mark the conflicting requirement resolved. [CITED: Phase 1 CONTEXT.md]  
**Warning signs:** “2028” or “SPPU” is copied from current JSX/requirements without corroborating evidence. [VERIFIED: source comparison]

### Pitfall 4: Treating Existing Profile URLs as Browser-Verified

**What goes wrong:** A centralized but stale/mistyped destination is repeated across every contact surface. [VERIFIED: source search]  
**Why it happens:** Deduplication is mistaken for identity validation.  
**How to avoid:** Keep the existing source values pending the explicit browser check; verify each destination resolves to Mayur’s intended account/address, then use one shared module in Hero, Contact, Navbar, and Footer. [CITED: Phase 1 CONTEXT.md]  
**Warning signs:** A link is called “verified” based only on a string in source code.

### Pitfall 5: Deleting or Changing the Wrong Resume Copy

**What goes wrong:** UI or maintainers use a noncanonical filename or remove a copy that another surface depends on.  
**Why it happens:** Two public PDFs exist. Their SHA-256 values were checked and match exactly; only `Mayur_Khandare_Resume.pdf` is currently referenced by Hero. [VERIFIED: local SHA-256 comparison; `Hero.tsx`]  
**How to avoid:** Link to `/Mayur_Khandare_Resume.pdf` now. Duplicate cleanup maps to AST-02/Phase 4; do not broaden Phase 1 into asset cleanup. [CITED: `.planning/REQUIREMENTS.md`, Phase 1 CONTEXT.md]  
**Warning signs:** A hard-coded `/resume.pdf` link or duplicate deletion is bundled into Phase 1.

### Pitfall 6: Stale Generated Types or Environment-Specific Warning

**What goes wrong:** Editing `.next/types/validator.ts` does not fix source, or a parent-directory lockfile warning is mistaken for the current TypeScript blocker.  
**Why it happens:** Next.js generated validators report the source route error, and this checkout separately emitted a Turbopack warning about a parent `package-lock.json`. [VERIFIED: local build output]  
**How to avoid:** Fix/remove the source module and rerun `npm run build`; only investigate `turbopack.root` if the nonfatal warning reproduces in the intended environment after the actual failure is fixed. [CITED: `next.config.ts`, `.planning/codebase/CONCERNS.md`]  
**Warning signs:** Changes to generated `.next` files or unrelated config edits precede a clean source-level build.

## Code Examples

### Resume-Supported Experience Record

Use the resume’s own terms and dates; keep any richer impact language out unless another confirmed source supports it. [VERIFIED: `public/Mayur_Khandare_Resume.pdf`]

```typescript
interface ExperienceEntry {
  organization: string;
  role: string;
  period: string;
  responsibilities: readonly string[];
}

const experience = [
  {
    organization: "Tantrata Solutions Pvt. Ltd.",
    role: "Web Development Intern",
    period: "June 2025 – July 2025",
    responsibilities: [
      "Researched WordPress plugins for hospital and OPD management systems.",
      "Designed software workflows and assisted in UI development.",
    ],
  },
] satisfies readonly ExperienceEntry[];
```

Do not treat this example as the complete dataset: add the second resume-supported Omegasoft entry only with the same exact-source rule. Do not add estimated impact, metrics, or technologies that the resume does not state. [VERIFIED: canonical resume PDF]

### Root-Relative Resume Link

```tsx
<a href={portfolio.resumePath} download>
  Download resume
</a>
```

Keep the URL aligned with the canonical file in `public/`; verify the resulting action in a browser before completion. [VERIFIED: `Hero.tsx`, public asset; CITED: Phase 1 CONTEXT.md]

## State of the Art

| Current approach | Phase 1 target | Impact |
|------------------|----------------|--------|
| Repeated literals in several client components and mixed local arrays | Small typed static module for Phase 1 identity/profile/resume/education and verified experience | Reduces drift without adding a remote data layer. [VERIFIED: repository search; CITED: Phase 1 CONTEXT.md] |
| Empty App Router special files | Remove files outside the current deliverable boundary; implement metadata routes in Phase 4 | Avoids malformed/incomplete framework modules and avoids guessing the origin. [VERIFIED: local build; CITED: Phase 1 CONTEXT.md] |
| No test runner or browser suite | Use the existing lint/build gates plus manual evidence and browser checks | No new dependency or test framework is necessary for this phase; broader browser automation remains Phase 5. [VERIFIED: `package.json`, `.planning/codebase/TESTING.md`; CITED: ROADMAP.md] |

**Deprecated/outdated:** None identified for the locked framework version. Do not infer framework updates from training data; follow the installed Next.js docs and current lockfile. [CITED: `AGENTS.md`, `package-lock.json`, installed Next.js docs]

## Project Constraints (from copilot-instructions.md)

No root `copilot-instructions.md` exists in this checkout, so no additional directives could be extracted. The project’s `AGENTS.md` requires using the installed Next.js guidance before framework code changes; the route and metadata conventions were checked in the bundled docs and official Next.js docs. [VERIFIED: repository root listing; CITED: `AGENTS.md`]

## Assumptions Log

No unsupported factual claims are treated as verified in this research. Unresolved education and external-link questions are listed below rather than assumed. [VERIFIED: source comparison]

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| — | None | — | — |

## Open Questions

1. **What is the exact official degree wording, awarding university, and expected completion year?**
   - What we know: The resume says Bachelor of Engineering in Computer Engineering at Zeal College, 2024–Present; current JSX and EVD-03 use B.Tech, SPPU, and 2024–2028. [VERIFIED: resume PDF, `Education.tsx`; CITED: `.planning/REQUIREMENTS.md`]
   - What’s unclear: Whether B.E./B.Tech are both officially used, whether SPPU should be named, and the correct graduation date.
   - Recommendation: Plan a human confirmation checkpoint against a current official academic record or explicit owner confirmation. Keep disputed fields unpublished until then.
2. **Do the existing email, GitHub, and LinkedIn destinations resolve to the intended current accounts?**
   - What we know: Source repeats GitHub and LinkedIn strings in Hero/Navbar/Footer and email in Hero/Contact/Footer. The resume PDF has mailto, GitHub, LinkedIn, and LeetCode URI annotations; its LinkedIn host differs (`linkedin.com` vs the component’s `www.linkedin.com`). [VERIFIED: repository search and PDF link-annotation inspection]
   - What’s unclear: Live ownership, reachability, and current email validity; the source annotations are not a browser check.
   - Recommendation: Browser-check each destination and record pass/fail before describing it as verified; D-09 permits current source values only pending that check. [CITED: Phase 1 CONTEXT.md]
3. **Are any other experience entries supported by a confirmed source beyond the resume?**
   - What we know: The preferred resume contains two internships; the current component contains additional claims. [VERIFIED: resume PDF and `Experience.tsx`]
   - What’s unclear: Whether other entries have independent source documents or confirmations.
   - Recommendation: Do not include an additional entry in Phase 1 unless its title, organization, dates, and published description have a specific confirmed source.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|-------------|-----------|---------|----------|
| Node.js | Next.js build and lint scripts | ✓ | 22.17.0 | — |
| npm | Install/run project scripts | ✓ | 10.9.2 | Use the committed npm lockfile; no alternate package manager is needed. |
| Next.js / React / TypeScript | App Router build and strict type checking | ✓ | 16.3.5 / 19.2.8 / 5.9.3 resolved | — |
| Browser automation framework | Not required for compile/lint; link and PDF behavior need manual browser verification | ✗ (no runner/config in repo) | — | Human browser check; broader automation is Phase 5. |

Versions and availability were probed locally; `npm run lint` completed successfully, while the baseline production build reached TypeScript and failed on the empty route module. [VERIFIED: local commands; `.planning/codebase/TESTING.md`]

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | None detected; no test runner is declared. [VERIFIED: `package.json`, `.planning/codebase/TESTING.md`] |
| Config file | None detected. [VERIFIED: `.planning/codebase/TESTING.md`] |
| Quick run command | `npm run lint` |
| Full suite command | `npm run build` |

### Phase Requirements → Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| BLD-01 | Production build passes after empty route cleanup | build | `npm run build` | ✅ script exists; baseline fails |
| BLD-03 | Existing stack remains unchanged | static review | `npm ls --depth=0` | ✅ |
| BLD-04 | No unintended zero-byte/disconnected placeholder remains | static scan/review | `Get-ChildItem src -Recurse -File \| Where-Object Length -eq 0` plus `rg` import scan | ✅ commands; no dedicated test |
| CONT-01/02 | Identity and summary match confirmed source | human content review | Compare rendered text and data module against canonical resume | ❌ Wave 0 not needed; evidence review |
| CONT-04/05, EVD-01 | Only sourced roles/dates/details appear and conflicts are resolved | human evidence review | Evidence table/checkpoint; not provable by lint | ❌ Wave 0 not needed; human gate |
| EVD-03 | Degree, institution, awarding university, and duration are accurate | human confirmation | Verify against official academic evidence/owner confirmation | ❌ Wave 0 not needed; blocking fact check |
| EVD-05, AST-04 | Profile/contact links go to intended destinations | browser/manual | Open each link and verify account/address identity | ❌ No browser suite; manual check required |
| AST-01 | Canonical resume opens/downloads | browser/manual | Click Hero resume action and confirm canonical PDF | ❌ No browser suite; manual check required |
| AST-05 | No form or API is represented as working | static review | Search for contact form/API callers and confirm route removal | ✅ source scan; no dedicated test |

### Sampling Rate

- **Per task commit:** `npm run lint` [VERIFIED: existing npm script]
- **Per wave merge:** `npm run build` [VERIFIED: existing npm script; baseline failure reproduced]
- **Phase gate:** Clean lint and production build; resolve education/link human checkpoints and confirm resume behavior before describing those claims/actions as verified. [CITED: ROADMAP.md, Phase 1 CONTEXT.md]

### Wave 0 Gaps

- No test framework or test files exist. Do not install one solely for Phase 1; lint/build plus targeted human source/browser checks fit the current static change. [VERIFIED: `.planning/codebase/TESTING.md`, `package.json`]
- Human confirmation is required for the education conflict and any experience/link claim without direct supporting evidence. [VERIFIED: source comparison; CITED: Phase 1 CONTEXT.md]

## Security Domain

Project configuration enables security enforcement at ASVS level 1. The OWASP ASVS project page identifies version 5.0.0 as its stable release; map this static phase to applicable controls rather than claiming full ASVS compliance. Chapter labels below were checked against the official versioned CSV. [VERIFIED: `.planning/config.json`; CITED: https://asvs.owasp.org/; https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/docs_en/OWASP_Application_Security_Verification_Standard_5.0.0_en.csv]

### Applicable ASVS Categories

| ASVS 5.0 area | Applies | Phase control |
|---------------|---------|---------------|
| V1 Encoding and Sanitization | Narrowly | Keep content source-controlled and render ordinary strings as text; keep href values to reviewed fixed destinations. No user-provided content is introduced. [CITED: official ASVS 5.0.0 CSV; VERIFIED: component source] |
| V2 Validation and Business Logic | No request input in scope | Do not add a form or request payload/API; the empty contact route is removed. [CITED: official ASVS 5.0.0 CSV; Phase 1 CONTEXT.md] |
| V3 Web Frontend Security | Limited | Preserve safe external-link attributes on new-tab links; do not inject source content as HTML. [CITED: official ASVS 5.0.0 CSV; VERIFIED: `Hero.tsx`, `Contact.tsx`] |
| V4 API and Web Service | No | No API/service remains in this scope after removing the empty contact route. [CITED: official ASVS 5.0.0 CSV; VERIFIED: route scan, Phase 1 CONTEXT.md] |
| V5 File Handling | Limited to static asset reference | Link only to the canonical existing public PDF; no upload or user-controlled file path is added. [CITED: official ASVS 5.0.0 CSV; VERIFIED: `Hero.tsx`, public assets] |
| V6 Authentication; V7 Session Management; V8 Authorization; V9 Self-contained Tokens; V10 OAuth and OIDC | No | No account, authentication, session, authorization, token, or OAuth flow is present in Phase 1. [CITED: official ASVS 5.0.0 CSV; VERIFIED: `.planning/codebase/ARCHITECTURE.md`] |
| V11 Cryptography; V12 Secure Communication | No new control surface | Do not add crypto/secrets or an external backend. Existing external HTTPS profile links should remain HTTPS. [CITED: official ASVS 5.0.0 CSV; VERIFIED: current contact source] |

### Known Threat Patterns for Static Next.js Portfolio

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Mistyped or unverified external destination | Spoofing | Browser-check the destination’s identity; centralization alone is not verification. [CITED: Phase 1 CONTEXT.md; VERIFIED: repeated source URLs] |
| Untrusted content inserted as HTML | Tampering / Information Disclosure | Keep copy in typed constants and render text; do not interpolate untrusted strings into `dangerouslySetInnerHTML`. [VERIFIED: `layout.tsx` theme script is static; source-module recommendation] |
| Fake contact API/form | Tampering / Elevation of Privilege | Remove the empty API and use only confirmed mail/profile links; do not add secrets or backend claims. [CITED: `.planning/PROJECT.md`, Phase 1 CONTEXT.md] |

## Sources

### Primary

- `npm run build` / `npm run lint` — local baseline build failure and lint pass, executed 2026-12-14. [VERIFIED: local tool output]
- `public/Mayur_Khandare_Resume.pdf` — preferred source for role names, dates, education wording, and resume-supported summary; duplicate PDF SHA-256 equality verified locally. [VERIFIED: local file extraction/hash]
- `.planning/phases/01-build-correctness-and-verified-content-foundation/01-CONTEXT.md` — locked phase boundaries and content-source rules. [CITED: project context]
- `.planning/REQUIREMENTS.md`, `.planning/ROADMAP.md`, `.planning/PROJECT.md`, `.planning/STATE.md` — requirement scope, phase success criteria, project constraints, and active-phase confirmation. [CITED: project planning files]
- `package.json`, `package-lock.json`, `tsconfig.json`, `src/app/page.tsx`, `src/app/layout.tsx`, listed components, and empty-source scan — current code and local stack evidence. [VERIFIED: repository]
- Next.js Route Handler docs — https://nextjs.org/docs/app/api-reference/file-conventions/route — named HTTP method handler convention; checked 2026-12-14. [CITED: official docs]
- Next.js metadata file docs — https://nextjs.org/docs/app/api-reference/file-conventions/metadata — special metadata conventions; checked 2026-12-14. [CITED: official docs]
- OWASP ASVS — https://asvs.owasp.org/ — stable version information and standard scope; checked 2026-12-14. [CITED: official project documentation]
- OWASP ASVS 5.0.0 requirement CSV — https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/docs_en/OWASP_Application_Security_Verification_Standard_5.0.0_en.csv — chapter names checked for this phase’s security mapping. [CITED: official versioned standard]

### Secondary

- `.planning/codebase/STACK.md`, `ARCHITECTURE.md`, `CONCERNS.md`, `TESTING.md`, and `CONVENTIONS.md` — project codebase analysis cross-checked against current source and direct build/lint runs. [CITED: repository planning docs]

## Metadata

**Confidence breakdown:**
- Build correctness: HIGH — baseline build and lint were run in this checkout; the blocker and warnings are observable. [VERIFIED: local commands]
- Stack and architecture: HIGH — resolved packages, route composition, and source imports were inspected directly. [VERIFIED: repository]
- Content accuracy: MEDIUM — the preferred resume was extracted and current source conflicts identified, but academic wording/affiliation and external destination ownership still need confirmation. [VERIFIED: resume/source comparison; CITED: Phase 1 CONTEXT.md]
- Validation strategy: HIGH — existing scripts and absence of test framework/config were checked. [VERIFIED: `package.json`, local commands, `.planning/codebase/TESTING.md`]

**Research date:** 2026-12-14  
**Valid until:** 2027-01-13 for stable architecture/content findings; recheck framework docs if the installed Next.js version changes.

RESEARCH COMPLETE
