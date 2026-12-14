# Portfolio Modernization Pitfalls

**Project:** Mayur Khandare Developer Portfolio
**Researched:** 2026-12-14

## Critical Pitfalls

### Pitfall 1: Empty route or metadata modules block production builds

**What goes wrong:** A convention-named file that has no valid export is still discovered by Next.js App Router. An empty `route.ts`, `robots.ts`, `sitemap.ts`, or `opengraph-image.tsx` can become a TypeScript validation failure or metadata-route warning instead of remaining a harmless placeholder.

**Evidence in this repository:** `src/app/api/contact/route.ts` is already confirmed to produce `TS2306: File ... is not a module`; `opengraph-image.tsx`, `robots.ts`, and `sitemap.ts` are empty placeholder modules.

**Prevention:**
- Remove placeholder files that are not required.
- If contact delivery is implemented, add a valid `POST` Route Handler with input validation and provider error handling.
- Export valid `MetadataRoute.Sitemap` and `MetadataRoute.Robots` values, or remove the files.
- Add a valid default export for `opengraph-image.tsx`, or replace it with a static `opengraph-image.png` and optional alt text.
- Keep only intentional route modules in the App Router tree.

**Verification:**
- Run `npm ci`, `npm run lint`, `npm run build`, and `npx tsc --noEmit` if it is not already implicit.
- Test generated `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, and `/api/contact` behavior against the intended deployment.
- Confirm the build exits zero and emits no `TS2306`, empty-module, or route-convention warnings.

**Confidence: HIGH** — Directly confirmed against the repository's production build failure and Next.js route/metadata conventions.

### Pitfall 2: A nonfunctional contact form creates false promises

**What goes wrong:** A styled form without verified mail delivery implies that messages are received. Empty API routes, accidental client-only success states, and missing spam or abuse controls create lost submissions and operational risk.

**Evidence in this repository:** `src/app/api/contact/route.ts` is empty and the project explicitly excludes fake working forms and unverified backend integration.

**Prevention:**
- Prefer working external mail, LinkedIn, and GitHub links for this static portfolio.
- Do not label an external email control as a submitted form.
- If server-side submission is added, use an actual provider, validate required fields and message length, rate-limit abusive requests, keep provider secrets server-side, and return provider-aware success/error states.
- Add honest copy that states the preferred contact method and expected response behavior.

**Verification:**
- Submit a real test message to the configured provider or confirm the mail URL opens with the correct address.
- Verify validation, provider failure, network failure, and success/error UI states.
- Confirm no credentials appear in client bundles or source control.
- Run automated checks for endpoint method, payload constraints, status codes, and rate limits if an API is retained.

**Confidence: HIGH** — Required by the project constraints and supported by the confirmed empty contact route.

### Pitfall 3: Theme initialization and provider state drift cause hydration errors or flash

**What goes wrong:** Server rendering defaults to light or unknown theme while the browser applies a stored dark theme first. Inconsistent keys, missing DOM synchronization, or reading browser state unsafely can flash the wrong colors or trigger hydration mismatches.

**Evidence in this repository:** The layout adds an inline script that reads `localStorage` and applies `data-theme`; `ThemeProvider` separately initializes with `useSyncExternalStore` and a server snapshot of light.

**Prevention:**
- Keep `theme` and the `"theme"` localStorage key centralized.
- Keep the pre-hydration inline script static, order it in `<head>`, and add no request or user-derived interpolation.
- Preserve `suppressHydrationWarning` only where browser-only theme attributes are intentionally different.
- Define a deterministic server snapshot and prevent theme-dependent interactive UI from assuming browser state before hydration.
- Maintain synchronization for toggle, system-theme changes, cross-tab `storage` events, and cleanup.

**Verification:**
- Test first load and reload with stored light, stored dark, no preference, and system dark mode.
- Verify no hydration warning in browser logs and no unexpected theme flash in throttled rendering.
- Test toggle, cross-tab updates, browser-back navigation, menu close, and rapid repeated toggles.
- Use a browser test rather than relying only on unit rendering.

**Confidence: MEDIUM** — Repository structure is direct evidence; no dedicated browser test or browser-library result was available in this research pass.

### Pitfall 4: Image or font optimization mistakes hurt layout stability and builds

**What goes wrong:** Using `<img>` without intrinsic dimensions, incorrect `fill` parents, wrong `sizes`, external hosts without `remotePatterns`, or oversized assets increases layout shift and payload. Build-time Google font retrieval can also make builds fail or become non-reproducible in restricted networks.

**Evidence in this repository:** Profile, project, and PDF assets exist locally; `next/font/google` loads Inter and Lora during build. Next.js image and static-export behavior can require deliberate loader configuration.

**Prevention:**
- Use `next/image` for raster portfolio assets and pass intrinsic dimensions or `fill` with a positioned parent.
- Supply accurate `sizes` for responsive rendered widths and meaningful `alt` text.
- Preload only the most important hero/profile image, and lazy-load below-the-fold project images.
- Keep a static local asset set and remove duplicate or unused large files.
- Verify every external image domain with `images.remotePatterns` or avoid external images.
- Preserve `next/font` if network builds are reliable; otherwise move approved font files to local assets.

**Verification:**
- Inspect browser Network sizes and `<img>`/`srcset` behavior at mobile and desktop widths.
- Verify the profile, resume, and project links return `200` and correct MIME types.
- Run Lighthouse or Playwright browser checks for layout shift and image payload.
- Confirm a clean build with network-disabled font caching only if offline builds are a deployment requirement.

**Confidence: HIGH** — Official Next.js image/font conventions and confirmed repository asset setup are well aligned.

### Pitfall 5: Animations create hidden content or motion issues

**What goes wrong:** Reveal classes that remain uninitialized, JavaScript timing failures, repeated observers, or non-applied motion preferences can leave content invisible or cause vestibular discomfort.

**Evidence in this repository:** Separate reveal hooks and scroll effects may create an IntersectionObserver for each section, with no test suite covering them.

**Prevention:**
- Render content visible by default; add reveal transitions only as progressive enhancement.
- Honor `prefers-reduced-motion: reduce` for transforms, smooth scrolling, parallax, progress effects, and long transitions.
- Avoid staggered or repeatedly replayed entrance effects for essential recruiter content.
- Consolidate scroll observers and cancel/cleanup listeners and animation frames.
- Do not use animation state as the sole signal for active navigation or content availability.

**Verification:**
- Test with JavaScript disabled and JavaScript delayed or blocked.
- Emulate reduced-motion and verify all essential content remains visible and usable.
- Inspect for duplicated observers/listeners and scroll animation jank.
- Exercise keyboard navigation and anchor jumps during active reveals.

**Confidence: MEDIUM** — Repository-specific observer behavior is confirmed, but end-to-end animation validation is missing.

## Moderate Pitfalls

### Pitfall 6: Semantic and keyboard accessibility regressions

**What goes wrong:** Decorative controls without accessible names, missing focus states, modal/menu focus escapes, skipped heading levels, low-contrast theme colors, or scroll-only section navigation exclude keyboard and assistive-technology users.

**Prevention:**
- Use one clear `<h1>`, ordered section headings, semantic `<nav>`, `<main>`, and `<footer>`.
- Make every icon button expose an accessible name and visible focus state.
- For the mobile menu, implement keyboard-operable open/close behavior, Escape handling, focus return, and synchronized body-scroll cleanup.
- Maintain 4.5:1 text contrast for normal text and 3:1 for large text/icons where applicable.
- Verify all portfolio actions in both themes and preserve a skip-to-content link.

**Verification:**
- Run axe or an equivalent automated accessibility scan in light and dark themes.
- Complete keyboard-only flows: menu, theme toggle, section links, project links, and resume download.
- Use browser accessibility snapshots and a screen-reader smoke test.
- Test at narrow mobile, tablet, laptop, and large desktop widths.

**Confidence: HIGH** — Semantic HTML and WCAG-oriented verification recommendations are established web standards.

### Pitfall 7: External links, downloads, and anchors are misconfigured

**What goes wrong:** `_blank` links can open without context or omitted opener protection, mail links can contain stale addresses, hash links can miss targets, and resume links can serve stale duplicates.

**Prevention:**
- Centralize verified GitHub, LinkedIn, email, project, and demo URLs.
- Use `target="_blank"` plus `rel="noopener noreferrer"` consistently for new-tab external links.
- Use clear link text and indicate when a PDF or external destination opens.
- Keep one canonical resume filename and remove or clearly distinguish duplicates.
- Verify hash targets and active-section IDs match actual section markup.

**Verification:**
- Crawl every `<a href>` and fail CI on broken destinations or unresolved hashes.
- Inspect `_blank` links for `noopener noreferrer`.
- Open each external profile and project URL manually and confirm it belongs to Mayur and represents a real deployment/repository.
- Download the canonical resume and verify the PDF opens and has the current content.

**Confidence: HIGH** — Repository concerns and HTML link conventions provide direct evidence.

### Pitfall 8: SEO metadata is incomplete or points to the wrong origin

**What goes wrong:** Missing canonical URL, robots, sitemap, Open Graph/Twitter metadata, icons, or a 404 site URL causes incomplete social previews and indexing ambiguity.

**Evidence in this repository:** Layout metadata lacks confirmed canonical/base URL and social image details; placeholder robots, sitemap, and Open Graph files remain.

**Prevention:**
- Confirm the final production origin before setting absolute metadata URLs.
- Define a clear title template, description, canonical URL, author, and verified social image.
- Implement `robots.ts`, `sitemap.ts`, and the icon/Open Graph convention only after choosing the public URL.
- Use stable, descriptive page-level text and avoid keyword stuffing or fabricated claims.
- Keep one canonical name and role description across metadata and visible content.

**Verification:**
- Inspect `<head>` on `/` and validate canonical, title, description, `og:*`, and `twitter:*` values.
- Fetch `/sitemap.xml`, `/robots.txt`, `/favicon.ico`, and `/opengraph-image` over the deployed origin.
- Share in a preview validator or social-card debugger and confirm dimensions and absolute URLs.
- Submit or inspect the sitemap in the relevant search-console property.

**Confidence: MEDIUM** — Official Next.js metadata conventions are clear, but the final domain and profile identity details are still unverified.

### Pitfall 9: Single-page navigation and active-section state become inaccurate

**What goes wrong:** Hash links, scroll offsets, sticky navigation height, IntersectionObserver thresholds, and browser history can disagree, so active highlights lag or skip sections.

**Prevention:**
- Use stable section IDs and consistent `scroll-margin-top`.
- Implement active state with section geometry and tolerate sticky-header height, not only observer callbacks.
- Provide fallback top/active behavior and clean up scroll listeners.
- Use accessible visible focus and preserve browser hash behavior.

**Verification:**
- Test direct `/#experience`, in-page navigation, browser back/forward, and manual scrolling.
- Test at all breakpoints and with an expanded sticky header/mobile menu.
- Verify anchor links do not place headings behind fixed navigation.

**Confidence: MEDIUM** — Code uses separate scroll and intersection effects, but exact implementation details vary.

### Pitfall 10: Deployment configuration differs from local behavior

**What goes wrong:** A build passes locally but fails on a clean host due to missing lockfile-based installs, network font retrieval, wrong root detection, unsupported static-export features, stale environment variables, or unresolved route modules.

**Evidence in this repository:** No CI/deployment configuration exists; a parent lockfile warning and Next.js 16/Turbopack constraints have been observed.

**Prevention:**
- Use `npm ci` in CI and production.
- Configure `turbopack.root` only if cross-environment root warnings reproduce.
- Pin package versions through `package-lock.json` and test framework upgrades with lint plus build.
- Add minimal Vercel-compatible build settings and document required environment variables.
- Decide explicitly whether deployment is native Next.js or static export before retaining Route Handlers or server features.

**Verification:**
- Add CI for install, lint, build, and browser smoke checks before merges.
- Deploy a preview build and test desktop/mobile navigation, theme, links, robots/sitemap, metadata, and asset delivery.
- Run the production build locally and in CI from a clean checkout.
- Confirm the production origin, HTTPS redirects, cache behavior, and 404 response.

**Confidence: MEDIUM** — Vercel-compatible Next.js guidance is official, while this project's exact deployment environment is not yet established.

## Minor Pitfalls

### Pitfall 11: Duplicate public assets and stale README/setup docs

**What goes wrong:** Maintaining duplicate resume PDFs or following generic setup text risks publishing one copy while updating another and adds confusion for maintainers.

**Prevention:**
- Keep one canonical resume asset and remove confirmed duplicate files.
- Replace the Create Next App README with project-specific setup, lint, build, test, environment, and deployment instructions.
- Document the public URL and asset maintenance location.

**Verification:**
- Search all references to resume filenames and asset paths.
- Follow the README on a clean machine and confirm the documented commands succeed.

**Confidence: HIGH** — Directly identified in the codebase concerns audit.

### Pitfall 12: No regression testing or CI turns small modernization changes into production outages

**What goes wrong:** Build-blocking modules, broken navigation, theme regressions, dead links, and metadata omissions reach production because no automated gate exists.

**Prevention:**
- Treat lint and production build as required CI gates.
- Add browser smoke tests for navigation, theme persistence, contact links, resume download, project/repository links, sitemap, robots, and Open Graph.
- Add link/content validation for hard-coded profile values and external destinations.

**Verification:**
- Confirm CI runs `npm ci`, lint, build, and browser smoke tests on pull requests and main.
- Produce preview deployments for visual and browser-level verification.
- Add tests incrementally starting with the highest-risk areas rather than overbuilding a test framework.

**Confidence: HIGH** — The absence of test and CI configuration is confirmed by the repository audit.

## Phase-Specific Warnings

| Phase topic | Likely pitfall | Mitigation / verification |
|---|---|---|
| Repair build blockers | Empty modules, route conventions, Turbopack root resolution | Remove or implement modules; run clean lint/build; reproduce parent-lockfile warning |
| Contact experience | Fake form or broken POST route | Prefer verified external mail links; if backend is introduced, test provider, validation, limits, and secrets |
| Theme modernization | Hydration mismatch, flash, stale state | Centralize storage/DOM state; test stored/system themes and browser logs |
| Image and asset cleanup | CLS, wrong sizing, stale PDFs, external image config | Use dimensions/sizes/fill; test at breakpoints; verify MIME/link availability; remove duplicates |
| Animation and navigation | Invisible content, reduced-motion failure, observer leaks | Progressive enhancement; CSS reduced-motion; cleanup effects; browser navigation tests |
| SEO metadata | Wrong origin, missing canonical/social output | Confirm domain; implement metadata and route exports; inspect head and crawled endpoints |
| Accessibility | Keyboard traps, low contrast, unlabeled controls | Semantic structure, axe scan, keyboard/screen-reader flows in both themes |
| External content | Unverified identity/profile/project claims | Centralize and manually verify links, roles, dates, repos, demos, certificate and asset claims |
| Deployment | Clean-host build, preview vs production environment differences | CI with `npm ci`; preview and production smoke tests; verify HTTPS and canonical origin |

## Sources

- Repository: `.planning/PROJECT.md`
- Repository: `.planning/codebase/CONCERNS.md`
- Next.js official route-handler, metadata, robots, sitemap, Open Graph, image, deployment, and static-export documentation.
- MDN `<a>` and accessibility guidance.
- W3C/MDN accessibility standards, where referenced for semantic structure and controls.
