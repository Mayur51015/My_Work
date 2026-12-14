# Feature Landscape

**Domain:** Recruiter-friendly developer portfolio
**Researched:** 2026-12-14
**Project context:** Brownfield Next.js App Router portfolio modernization

## Recruiter Information Model

A recruiter should be able to answer these questions within roughly 30 seconds:

1. Who is this developer and what role are they targeting?
2. What has they actually built, and can I verify it?
3. What technologies do they use credibly?
4. What relevant experience or education supports the claim?
5. How can I view their work or contact them?

The portfolio should therefore lead with identity and verified work, then provide concise supporting evidence, then make contact actions persistent and unambiguous.

## Table Stakes

Features users expect. Missing these makes the portfolio feel incomplete or unreliable.

| Feature | Why Expected | Complexity | Implementation Notes and Dependencies |
|---------|--------------|------------|---------------------------------------|
| Clear professional identity and role headline | Recruiters need to understand fit immediately | Low | Static content in `Hero`; depends on one verified, current title such as the existing Full-Stack Developer positioning |
| Concise About summary | Provides credibility and direction beyond a tagline | Low | Replace generic copy in `About`; depends on verified skills, target role, and profile facts |
| Prominent Projects section | Project work is the primary evidence for a software candidate | Medium | Add `Projects` between Skills and Experience or after About; each card needs verified name, problem, role, stack, outcome, repository URL, and optional live URL |
| Verified project repository and demo links | Recruiters expect to inspect claims, not rely on screenshots alone | Medium | Links may ship only after repository and deployment verification; static Next.js links; no GitHub API dependency required |
| Resume download | Common action for ATS and offline review | Low | Existing resume PDFs exist; requires verification that one canonical file is current and public |
| Skills organized by evidence area | Unstructured lists are hard to scan | Low-Medium | Update `Skills`; optional grouping for Languages, Frameworks, Databases, Tools, and Practices; avoid inflated or unverified proficiency bars |
| Experience with role, organization, dates, and impact | Establishes real-world relevance | Medium | Update `Experience`; depends on source conflict resolution and verified employment information |
| Education section | Expected for a student or early-career candidate | Medium | Update `Education`; depends on verified institution, degree, dates, and location |
| Open-source or community work with verifiable links | Gives independent proof of contribution | Medium | Update `OpenSource`; depends on repository, issue/PR, organization, role, dates, and contribution description verification |
| Certifications with issuers and verification links | Recruiters can validate claimed credentials | Medium | Update `Certifications`; each item needs issuer, completion date, credential ID only if public and verified, and verification URL |
| Working contact actions | A portfolio must provide a reliable next step | Low | Use mailto, LinkedIn, GitHub, and optionally a copy-email action; remove or leave out the empty contact API route |
| Semantic page structure and keyboard accessibility | Basic mobile, screen-reader, and hiring-process accessibility | Medium | Use a single `h1`, ordered headings, landmarks, labels, visible focus, native controls, sufficient contrast, and accessible external-link indicators |
| Responsive navigation and active-section behavior | Recruiters browse from phones, tablets, and desktops | Medium | Existing `Navbar`; improve scroll tracking, menu closure, Escape handling, focus behavior, and active-link semantics |
| Mobile-first responsive layout | The site must remain readable on narrow screens | Medium | Refactor CSS/components where needed; depends on real browser testing at common viewport widths |
| Dark/light theme that does not hide content | Theme support is expected and must preserve contrast | Low-Medium | Existing `ThemeProvider`; audit both themes and honor system preference without flash |
| Reduced-motion support | Accessibility and user comfort for scroll/reveal effects | Low-Medium | Existing `useScrollReveal`; gate animations and provide non-animated fallback |
| Production metadata, Open Graph image, sitemap, and robots | Helps search sharing and discoverability | Low-Medium | Implement in `layout.tsx`, `opengraph-image.tsx`, `sitemap.ts`, and `robots.ts`; depends on canonical deployment URL |
| Favicon and social preview | Basic production polish and brand consistency | Low | Reuse or create verified portfolio identity asset; depends on stable image dimensions and Next.js route support |
| Optimized image and resume delivery | Poor media loading damages perceived quality | Medium | Use Next.js `Image`, appropriate dimensions and formats, lazy-load below-the-fold media, and verify no duplicate PDF assets |
| Production build and lint correctness | Broken routes or placeholders indicate unreliability | Medium | Remove or implement empty `api/contact`, Open Graph, sitemap, robots placeholders; run lint and production build |

## Differentiators

Features that provide stronger recruiter evidence without becoming a CMS or backend platform.

| Differentiator | Value Proposition | Complexity | Implementation Notes and Dependencies |
|----------------|-------------------|------------|---------------------------------------|
| Impact-first project case studies | Connects implementation to an actual problem and measurable result | High | Each project needs 3-5 concise sections: problem, contribution, architecture decisions, verification, and outcome; depends on accurate technical facts |
| Project filtering or focused role views | Lets a recruiter reach relevant work quickly | Medium-High | Static category filters only; depends on consistent tags and no remote data; must remain keyboard accessible |
| Live, reproducible demos | Provides immediate proof beyond source review | Medium | Use deployed demos only for verified, stable projects; add loading/fallback states where external embeds are unreliable |
| Architecture or design snapshots | Demonstrates engineering judgment for complex projects | Medium-High | Add diagrams or screenshots to selected project cards/case studies; depends on authored, accurate assets |
| Verified outcomes and metrics | Quantifies impact and differentiates polished evidence from feature lists | Medium-High | Publish only confirmed metrics such as performance, test coverage, users, or issues resolved; never estimate for presentation |
| Contribution walkthrough | Explains open-source work in recruiter-readable terms | Medium | Link an issue or PR and summarize accepted or merged changes; depends on permission and link verification |
| Recruiter-friendly resume/PDF consistency | Ensures every channel tells the same story | Low-Medium | Audit PDF, web copy, LinkedIn, and GitHub naming, dates, roles, and repository links |
| Strong page-level sharing metadata | Makes referrals and social previews credible | Low-Medium | Add title, description, canonical URL, Open Graph data, and a representative image; depends on final domain |
| Subtle, purposeful interaction system | Polishes the experience without turning the portfolio into a demo | Medium | Standardize reveal timing, hover states, active navigation, and progress indication; requires reduced-motion testing |
| Print-friendly resume or portfolio section | Useful for offline hiring workflows | Medium | Add print CSS and hide navigation, animations, decorative controls, and nonessential links |
| Browser-level quality evidence | Demonstrates release readiness and reduces visual regressions | Medium-High | Add Playwright or equivalent smoke tests for navigation, theme, key links, mobile menu, and contact actions; depends on test baseline |
| Deployment documentation | Makes the project maintainable and auditable | Low | Document Vercel build settings, canonical domain, environment requirements, and asset/link verification in repository docs |

## Anti-Features

Features to explicitly avoid for this scope.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| Fake or nonfunctional contact form | It creates false expectations and adds unverified backend behavior | Use mailto and verified external profile links; make any email-copy action clearly local |
| Claim-only project cards | Screenshots and broad feature lists cannot be independently checked | Require repository and, where available, live demo links with accurate problem, stack, contribution, and outcome |
| Invented or estimated resume information | Dates, titles, metrics, and certificate IDs can damage credibility | Hide or omit unconfirmed fields until Mayur verifies source material |
| Auto-fetched GitHub statistics as the source of truth | Stars, commits, and contribution counts change and may imply personal ownership of organization work | Use only briefly documented, verified evidence and stable repository links |
| Custom CMS or admin dashboard | The content is small and static; it adds operational and security overhead | Centralize static content in `src/data/portfolio.ts` only if component duplication warrants it |
| Authentication or member accounts | No recruiter-facing need exists | Keep public static portfolio routes only |
| Generic template branding | It weakens Mayur's identity and the project can feel copied | Preserve his identity, verified work, existing architecture, and a restrained visual system |
| Proficiency percentages or five-star ratings | They are subjective and difficult to compare | Use evidence-based skill grouping and project/experience context |
| Heavy 3D effects, auto-playing media, or decorative loaders | They distract recruiters and create mobile, accessibility, and performance risk | Use small reveal transitions and stable, content-first layouts |
| Multiple redundant pages for a short portfolio | It adds navigation cost and weakens the single-page scan | Preserve the App Router and use anchor sections unless a detailed case study is justified |
| Live chat or social automation | It implies always-on support and requires backend operations | Offer ordinary mail and professional-network links |
| Backend API, database, or analytics platform | Not needed for static portfolio presentation | Keep static content and external actions; add privacy-conscious basic analytics only if explicitly required |

## Feature Dependencies

```text
Verified identity/content
  -> accurate Hero and About copy
  -> consistent resume and navigation

Verified projects
  -> Projects section
  -> project repository/live-demo links
  -> project case studies
  -> architecture screenshots or diagrams

Verified experience, education, and certificates
  -> resume and portfolio consistency
  -> credibility of supporting sections
  -> ATS-friendly text

Canonical deployment URL
  -> metadata
  -> sitemap
  -> robots
  -> canonical Open Graph output
  -> production asset verification

Central static content module (optional)
  -> consistent project, experience, skill, and certification data
  -> link and resume maintenance

Build correctness
  -> placeholder cleanup
  -> lint/build validation
  -> browser and deployment validation

Accessibility foundation
  -> responsive navigation
  -> theme implementation
  -> reveal/reduced-motion behavior
  -> keyboard and screen-reader quality

Stable project assets
  -> optimized project and profile media
  -> social preview
  -> fast mobile rendering
```

## MVP Recommendation

Build in this order:

1. Repair production build blockers and remove the empty contact route or replace it with no server route.
2. Verify and centralize the essential profile facts: target role, About copy, skills, experience, education, links, and resume.
3. Add a verified Projects section with stable repository URLs and live demos only when confirmed.
4. Correct Experience, Open Source, Certifications, Contact, and canonical resume presentation.
5. Implement responsive navigation, active-section behavior, accessibility, theme, and reduced-motion quality.
6. Add production metadata, sitemap, robots, favicon, Open Graph output, and canonical URL.
7. Optimize existing assets and run lint, production build, browser smoke tests, and Vercel validation.

Defer until the MVP is stable:

- Project filtering or case-study depth: useful but only after there are enough verified projects to justify it.
- Architecture snapshots and metrics: only where Mayur has accurate, reviewable evidence.
- Print CSS: low priority until web content and resume are consistent.
- Browser automation and detailed CI: valuable before deployment but not a replacement for content verification.
- Optional analytics: should follow a privacy and deployment decision, not precede core release.

## Sources

- Project requirements and constraints: `.planning/PROJECT.md`
- Existing implementation and component boundaries: `.planning/codebase/ARCHITECTURE.md`
- Feature categorization is grounded in recruiter portfolio norms and the project's explicit brownfield constraints; no unverified external market claims are included.
