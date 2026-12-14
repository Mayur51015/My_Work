# Testing Patterns

**Analysis Date:** 2026-12-14

## Test Framework

**Runner:** Not detected.

**Assertion Library:** Not detected.

**Configuration:** No Jest, Vitest, Playwright, Cypress, or Testing Library configuration is present.

**Package Scripts:**
- `npm run dev` - starts the Next.js development server.
- `npm run build` - creates a production Next.js build.
- `npm run start` - starts the built application.
- `npm run lint` - runs ESLint across the repository.

The test framework and test-script entries do not exist in `package.json`.

## Test File Organization

**Location:** No test suite or test directory is present.

**Naming:** No test file naming convention is established.

**Structure:** No `*.test.*`, `*.spec.*`, `__tests__/`, integration, or end-to-end test structure is present under `src/` or elsewhere in the repository.

## Test Structure

**Suite Organization:** Not applicable.

**Patterns:** Not applicable.

No test setup, teardown, fixtures, factories, mocks, or assertions are currently implemented.

## Mocking

**Framework:** Not detected.

**Patterns:** No mocking conventions exist.

**What to Mock:** Browser APIs and external services will require mocks when tests are introduced, especially theme storage/media queries in `src/components/ThemeProvider.tsx`, intersection and scroll APIs in `src/components/Navbar.tsx` and `src/hooks/useScrollReveal.ts`, and external GitHub/contact integrations.

**What NOT to Mock:** Keep framework rendering and Next.js route behavior real in integration tests where practical. `src/app/page.tsx` is a suitable composition-level target because it assembles the portfolio sections.

## Fixtures and Factories

**Test Data:** Static portfolio content is defined in `src/data/portfolio.ts`, but no test fixtures or factories exist.

**Location:** When added, test fixtures should be co-located with the feature or kept in a dedicated test directory; the repository has no established location yet.

## Coverage

**Requirements:** None enforced.

**View Coverage:** No coverage command or reporter is configured.

## Test Types

**Unit Tests:**
- No unit test framework or unit test files are present.
- Strong candidates include pure/custom hooks and data mapping in `src/hooks/useScrollReveal.ts`, `src/lib/github.ts`, and `src/data/portfolio.ts`.

**Integration Tests:**
- No integration test framework or files are present.
- Add tests for route composition and browser behavior around `src/app/page.tsx`, `src/app/layout.tsx`, `src/components/Navbar.tsx`, and `src/components/ThemeProvider.tsx`.

**E2E Tests:**
- Not used. No Playwright or Cypress dependency or configuration is present.
- The main user flows to cover would be navigation, theme switching, mobile menu behavior, anchor scrolling, and contact-link behavior.

## Lint and Build Verification

- Run `npm run lint` from the repository root to execute the Next.js Core Web Vitals and TypeScript ESLint configuration in `eslint.config.mjs`.
- Run `npm run build` from the repository root to validate production compilation and Next.js framework integration.
- ESLint 9 and strict TypeScript settings in `tsconfig.json` provide static checks, but they are not replacements for automated tests.
- TypeScript `noEmit` is enabled in `tsconfig.json`; `npm run build` performs the Next.js production build with generated output disabled in the compiler configuration.

## CI Configuration

**Hosting CI:** Not detected.

**Pipeline:** No `.github/workflows/` directory or CI workflow files are present.

**Expected local gates:** At minimum, add a repository CI job that runs `npm run lint` and `npm run build`; add test commands once a runner is chosen and wired into `package.json`.

## Common Testing Patterns

**Async Testing:** No async test conventions exist.

**Error Testing:** No error tests exist. Future coverage should address API failures and external fetch failures, especially in `src/lib/github.ts` and `src/app/api/contact/route.ts` when implementations are added.

**Accessibility and Browser Behavior:** No automated accessibility or browser test suite exists. Prioritize tests for reduced-motion behavior in `src/hooks/useScrollReveal.ts`, theme SSR/hydration behavior in `src/components/ThemeProvider.tsx`, and keyboard/ARIA state in `src/components/Navbar.tsx`.

---

*Testing analysis: 2026-12-14*
