# Codebase Concerns

**Analysis Date:** 2026-12-14

## Tech Debt

**Incomplete placeholder files remain in active source paths:**
- Issue: Eight source files are zero bytes, including route, metadata, data, and integration placeholders.
- Files: `src/app/api/contact/route.ts`, `src/app/opengraph-image.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/components/GitHubActivity.tsx`, `src/components/Projects.tsx`, `src/data/portfolio.ts`, `src/lib/github.ts`
- Impact: Empty route/module files fail TypeScript validation and can make Next.js treat expected app routes as malformed modules. The other placeholders are disconnected from the current page and increase the chance of future work using an incorrect or incomplete implementation location.
- Fix approach: Implement the route and metadata modules or remove them if they are not required. Remove unreferenced placeholder components/data/library files, or complete and integrate them deliberately.
- Priority: High

**Duplicate resume asset:**
- Issue: `public/Mayur_Khandare_Resume.pdf` and `public/resume.pdf` are both 95,199-byte files, while the current UI references only `public/Mayur_Khandare_Resume.pdf`.
- Files: `public/Mayur_Khandare_Resume.pdf`, `public/resume.pdf`, `src/components/Hero.tsx`
- Impact: Maintainers can update the wrong copy, and the unused duplicate adds avoidable repository and deployment data.
- Fix approach: Confirm whether both filenames are intentional, then keep one canonical asset and update all references.
- Priority: Low

**Default Next.js README no longer matches project setup:**
- Issue: `README.md` contains the generic Create Next App instructions and references `app/page.tsx`, while this repository uses `src/app/page.tsx`.
- Files: `README.md`, `src/app/page.tsx`
- Impact: Setup or routing guidance is misleading and can waste time for contributors.
- Fix approach: Replace the template with project-specific install, development, build, lint, environment, and deployment instructions.
- Priority: Low

## Known Bugs

**Production build fails TypeScript validation:**
- Symptoms: `npm run build` compiles the Next.js application but fails with `TS2306: File .../src/app/api/contact/route.ts is not a module` for both `.next/dev/types/validator.ts` and `.next/types/validator.ts`.
- Files: `src/app/api/contact/route.ts`, `tsconfig.json`, `package.json`
- Trigger: Running `npm run build` or a deployment build that executes Next.js type checking.
- Workaround: No repository-level workaround is confirmed; lint passes, but production build readiness is blocked.
- Fix approach: Add valid route exports such as `POST`/`GET` only if the contact API is required, or delete the empty route file. Then rerun `npm run build`.
- Priority: High

**Empty metadata and app-route files emit build warnings:**
- Symptoms: Turbopack warns that `src/app/opengraph-image.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts` use or act as app-route modules despite having no exports.
- Files: `src/app/opengraph-image.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`
- Trigger: Production build route discovery or metadata collection.
- Workaround: None required for lint, but the warnings expose incomplete or invalid route metadata.
- Fix approach: Implement valid `sitemap`, `robots`, and Open Graph image exports or remove the empty files.
- Priority: Medium

**Turbopack workspace root detection may resolve the wrong lockfile:**
- Symptoms: `npm run build` reports that a parent-directory package lock at `C:\Users\mayur\package-lock.json` was ignored because it is outside the repository, and suggests configuring `turbopack.root`.
- Files: `next.config.ts`, `package-lock.json`
- Trigger: Running Next.js builds from this repository on a machine with a parent lockfile.
- Workaround: None is needed for compilation itself, but the build warning can change resolution behavior across environments.
- Fix approach: Set `turbopack.root` explicitly in `next.config.ts` if this warning reproduces outside the current checkout.
- Priority: Low

## Security Considerations

**No active contact server integration is implemented:**
- Risk: The contact section uses public mail, LinkedIn, and GitHub links, and `src/app/api/contact/route.ts` is empty. There is no server-side mail/API handling, so no server secrets are currently exposed by this implementation.
- Files: `src/app/api/contact/route.ts`, `src/components/Contact.tsx`
- Current mitigation: External links use `noopener noreferrer` where implemented for `_blank` links in `src/components/Contact.tsx`, `src/components/Navbar.tsx`, and `src/components/Hero.tsx`.
- Recommendations: If a contact POST route is later added, validate input, apply rate limiting, configure provider secrets outside source control, and add provider/API error handling.
- Priority: Medium

**Theme initialization uses local storage and an inline script:**
- Risk: `src/app/layout.tsx` contains an inline theme script read by `dangerouslySetInnerHTML`; its current behavior is static and constant, but adding dynamic data to that script later would create an XSS risk.
- Files: `src/app/layout.tsx`
- Current mitigation: The script contains only theme lookup logic and is wrapped in a try/catch; no untrusted data is interpolated.
- Recommendations: Keep the script static and avoid interpolating request or user-derived values into it.
- Priority: Low

## Performance Bottlenecks

**Google font loading is not explicitly self-hosted or verified for offline builds:**
- Problem: `src/app/layout.tsx` uses `next/font/google` for Inter and Lora, causing build-time font retrieval to depend on network availability.
- Files: `src/app/layout.tsx`
- Cause: Next.js font optimization fetches Google font assets during build unless the environment and cache permit it.
- Improvement path: Preserve `next/font` for optimization, but verify CI network behavior or switch to local font assets if offline/reproducible builds are required.
- Priority: Low

**Animation and scroll components attach repeated browser observers/listeners:**
- Problem: Section reveal, scroll progress, and navbar effects use IntersectionObserver, requestAnimationFrame, and window listeners in separate client components.
- Files: `src/hooks/useScrollReveal.ts`, `src/components/ScrollProgress.tsx`, `src/components/Navbar.tsx`
- Cause: Each section calling `useScrollReveal()` creates a separate observer, and the navbar has separate scroll and intersection effects.
- Improvement path: No bottleneck is confirmed at the current page size, but a shared IntersectionObserver or centralized scroll state should be considered if the page is substantially expanded.
- Priority: Low

## Fragile Areas

**Several intentionally empty files are easy to misinterpret or accidentally activate:**
- Files: `src/app/api/contact/route.ts`, `src/app/opengraph-image.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/components/GitHubActivity.tsx`, `src/components/Projects.tsx`, `src/data/portfolio.ts`, `src/lib/github.ts`
- Why fragile: Their names imply implemented functionality, but Next.js and TypeScript currently see them as empty or invalid modules. A small integration change can silently turn placeholder intent into a build failure.
- Safe modification: Remove unneeded files explicitly, or implement and import/export them with matching Next.js conventions before enabling route or component imports.
- Test coverage: No test suite covers these files or route behavior.
- Priority: High

**Inline theme behavior spans layout, provider, and CSS:**
- Files: `src/app/layout.tsx`, `src/components/ThemeProvider.tsx`, `src/app/globals.css`
- Why fragile: Initial theme is set directly in `src/app/layout.tsx`, while later state is owned by `useSyncExternalStore` in `src/components/ThemeProvider.tsx`; the DOM attribute and localStorage fallback must remain synchronized.
- Safe modification: Keep light/dark values and storage keys centralized, and add a browser-level theme test if theme behavior changes.
- Test coverage: No theme or hydration tests are present.
- Priority: Medium

**Mobile navigation and body-scroll locking rely on imperative DOM state:**
- Files: `src/components/Navbar.tsx`
- Why fragile: The open-menu effect writes `document.body.style.overflow`, and cleanup is tied to effect lifecycle. It must remain synchronized across route changes and rapid open/close interactions.
- Safe modification: Preserve cleanup logic and test menu open, close, route change, and viewport-resize behavior.
- Test coverage: No component or browser tests are present.
- Priority: Medium

**External profile and social links are repeated across components:**
- Files: `src/components/Navbar.tsx`, `src/components/Hero.tsx`, `src/components/Contact.tsx`, `src/components/Footer.tsx`
- Why fragile: GitHub, LinkedIn, and email values are hard-coded in several places. A profile or address change requires coordinated edits.
- Safe modification: Centralize public profile values in a typed data module and update every component to consume it.
- Test coverage: No link validation test exists.
- Priority: Medium

## Dependencies at Risk

**Next.js 16.3.5 and ESLint 9 are newly significant toolchain constraints:**
- Risk: The build uses Next.js 16.3.5 with React 19.2.8 and TypeScript 5, while repository configuration and guidance reflect the currently installed Next.js conventions. Package updates can introduce app-router or Turbopack validator changes.
- Impact: Empty or misplaced route modules can cause build failures, as already observed with `src/app/api/contact/route.ts`.
- Migration plan: Keep `package-lock.json` as the source of dependency state, run lint and production build for every dependency update, and read the bundled Next.js 16 guidance in `node_modules/next/dist/docs/` before route or framework changes.
- Files: `package.json`, `package-lock.json`, `next.config.ts`, `node_modules/next/dist/docs/`
- Priority: Medium

## Missing Critical Features

**No automated test suite or test configuration:**
- Problem: No `*.test.*`, `*.spec.*`, test directories, or test runner configuration were detected.
- Blocks: Regressions in theme switching, navigation, scroll behavior, external links, asset availability, route generation, and production build readiness are not detected automatically.
- Fix approach: Start with build and lint as CI gates, then add component tests for navigation/theme/contact behavior and route/build smoke tests.
- Files: `package.json`, `eslint.config.mjs`, `src/components/Navbar.tsx`, `src/components/ThemeProvider.tsx`
- Priority: High

**No CI workflow is present:**
- Problem: No `.github/workflows` directory or CI configuration was detected.
- Blocks: Lint and production build failures can reach deployment or merge without an automated gate.
- Fix approach: Add CI for `npm run lint` and `npm run build`, using `npm ci` with `package-lock.json`.
- Files: `.github/` (not present), `package.json`, `package-lock.json`
- Priority: High

**No deployment configuration is present:**
- Problem: No `vercel.json`, Dockerfile, or explicit platform configuration was detected.
- Blocks: The repository cannot document or enforce environment-specific build settings such as a Turbopack root or deployment runtime.
- Fix approach: Add only the platform configuration actually used by deployment, and document required environment variables and build commands.
- Files: `next.config.ts`, `package.json`
- Priority: Low

## Test Coverage Gaps

**No automated test coverage exists:**
- What's not tested: Component rendering, responsive navigation, theme persistence, scroll reveals, resume/download links, external link attributes, route behavior, sitemap/robots/Open Graph output, and production build success.
- Files: `src/app/page.tsx`, `src/components/`, `src/app/`, `public/Mayur_Khandare_Resume.pdf`
- Risk: UI and framework regressions can reach production unnoticed. The current production build failure is the highest-priority regression already established by direct validation.
- Priority: High

---

*Concerns audit: 2026-12-14*
