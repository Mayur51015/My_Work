# Roadmap: Mayur Khandare Developer Portfolio

## Overview

This roadmap modernizes the existing Next.js portfolio in delivery order: establish build and content correctness, publish verified recruiter evidence, harden responsive navigation and accessibility, complete SEO and asset production, and finish with browser and deployment validation.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3, 4, 5): Planned milestone work

- [ ] **Phase 1: Build Correctness and Verified Content Foundation** - Repair build blockers and establish accurate, verified portfolio facts.
- [ ] **Phase 2: Recruiter Evidence and Projects** - Present verified projects and supporting professional evidence in recruiter-friendly sections.
- [ ] **Phase 3: Responsive Navigation and Accessibility** - Complete responsive navigation, theme, focus, and reduced-motion behavior.
- [ ] **Phase 4: SEO and Asset Production Polish** - Produce canonical discovery metadata and optimized, curated assets.
- [ ] **Phase 5: Browser Quality and Deployment** - Validate browser behavior, production builds, links, and Vercel readiness.

## Phase Details

### Phase 1: Build Correctness and Verified Content Foundation
**Goal**: The portfolio builds cleanly and publishes only accurate, source-backed identity and professional content.
**Depends on**: Nothing (first phase)
**Requirements**: BLD-01, BLD-03, BLD-04, CONT-01, CONT-02, CONT-04, CONT-05, EVD-01, EVD-03, EVD-05, AST-01, AST-04, AST-05
**Success Criteria** (what must be TRUE):
  1. Running the production build completes without route-module or TypeScript failures.
  2. Recruiters see Mayur's verified identity, a concise About summary, and consistent education and experience evidence.
  3. The canonical resume downloads successfully, and contact actions lead only to verified destinations.
  4. No empty API/module placeholder or disconnected source placeholder remains in released routes.
**Plans**: TBD

### Phase 2: Recruiter Evidence and Projects
**Goal**: Recruiters can evaluate Mayur's real projects and evidence-based professional work without encountering fabricated claims.
**Depends on**: Phase 1
**Requirements**: CONT-03, PRJ-01, PRJ-02, PRJ-03, PRJ-04, PRJ-05, EVD-02, EVD-04
**Success Criteria** (what must be TRUE):
  1. A prominent Projects section displays only verified repositories and live demos.
  2. Each project card presents supported descriptions, technologies, repository links, and live links when available.
  3. Skills, open-source work, certifications, and achievements are presented with source-backed detail and no invented metrics.
  4. Project images and credential evidence match real source materials rather than fabricated screenshots or certificates.
**Plans**: TBD
**UI hint**: yes

### Phase 3: Responsive Navigation and Accessibility
**Goal**: Users can navigate and read the portfolio accessibly across responsive layouts and theme preferences.
**Depends on**: Phase 2
**Requirements**: UI-01, UI-02, UI-03, UI-04, UI-05, UI-06
**Success Criteria** (what must be TRUE):
  1. Every navigation link reaches the correct section on desktop and mobile.
  2. Sticky navigation accurately identifies the active section, and mobile menu use supports keyboard, Escape, focus, and scroll behavior.
  3. Light and dark themes remain readable, persist consistently, and do not flash or produce hydration warnings.
  4. Semantic structure, visible focus, contrast, and reduced-motion behavior remain usable from keyboard and assistive technology.
**Plans**: TBD
**UI hint**: yes

### Phase 4: SEO and Asset Production Polish
**Goal**: The finished portfolio has canonical discovery metadata and efficient, curated production assets.
**Depends on**: Phase 2
**Requirements**: AST-02, AST-03, SEO-01, SEO-02, SEO-03
**Success Criteria** (what must be TRUE):
  1. The page uses confirmed title, description, canonical URL, and Open Graph output.
  2. Favicon, sitemap, robots, and social preview routes are available and reference the confirmed production origin.
  3. Profile and project media load through optimized delivery with valid intrinsic dimensions.
  4. Duplicate or unused assets are removed, and external links and resume downloads use safe verified destinations.
**Plans**: TBD

### Phase 5: Browser Quality and Deployment
**Goal**: The portfolio passes repeatable browser, build, link, and Vercel production checks.
**Depends on**: Phase 3 and Phase 4
**Requirements**: BLD-02, BLD-05, SEO-04, SEO-05
**Success Criteria** (what must be TRUE):
  1. Lint and production build scripts run successfully through documented npm commands.
  2. Browser smoke verification covers navigation, theme, responsive layouts, links, and resume download behavior.
  3. Generated routes and public assets contain no missing images or broken links.
  4. A clean Vercel preview and production deployment succeeds with the existing Next.js configuration.
**Plans**: TBD

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Build Correctness and Verified Content Foundation | 0/0 | Not started | - |
| 2. Recruiter Evidence and Projects | 0/0 | Not started | - |
| 3. Responsive Navigation and Accessibility | 0/0 | Not started | - |
| 4. SEO and Asset Production Polish | 0/0 | Not started | - |
| 5. Browser Quality and Deployment | 0/0 | Not started | - |

**Coverage:** 34/34 v1 requirements mapped; no orphaned requirements.
