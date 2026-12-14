# Coding Conventions

**Analysis Date:** 2026-12-14

## TypeScript and React Patterns

- The project uses Next.js App Router with React 19 in `package.json`; route entry points live under `src/app/`, reusable UI components under `src/components/`, hooks under `src/hooks/`, and static portfolio data under `src/data/`.
- The root route is a server component that composes client and server components in `src/app/page.tsx`. Browser-dependent components declare `"use client"` at the top, such as `src/components/Navbar.tsx`, `src/components/Contact.tsx`, and `src/components/ThemeProvider.tsx`.
- Default exports are used for route and page components, for example `src/app/page.tsx`, `src/app/layout.tsx`, and `src/components/Hero.tsx`. Named exports are used for reusable hooks and icon/provider helpers, such as `src/hooks/useScrollReveal.ts`, `src/components/Icons.tsx`, and `src/components/ThemeProvider.tsx`.
- Function components use the `function ComponentName()` form and return JSX directly. No class components or JSX factories are used.
- React state and effects are explicit: `useState`, `useEffect`, `useCallback`, `useRef`, `useSyncExternalStore`, and custom hooks are used in `src/components/Navbar.tsx`, `src/components/ThemeProvider.tsx`, `src/components/ScrollProgress.tsx`, and `src/hooks/useScrollReveal.ts`.
- Reusable option and data shapes are declared with TypeScript `interface` or `type` definitions in the owning module, including `src/hooks/useScrollReveal.ts`, `src/components/ThemeProvider.tsx`, `src/components/Experience.tsx`, and `src/components/Icons.tsx`.
- The TypeScript compiler is strict with `noEmit` enabled in `tsconfig.json`. Add types rather than weakening strictness; `React.ReactNode` is accepted where framework types are needed.

## Naming Patterns

**Files:**
- Components and hooks use PascalCase or camelCase according to purpose: `src/components/Navbar.tsx`, `src/components/ThemeProvider.tsx`, and `src/hooks/useScrollReveal.ts`.
- Route infrastructure follows Next.js conventions: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, and `src/app/api/contact/route.ts`.
- Utility modules use lowercase names: `src/lib/github.ts` and `src/data/portfolio.ts`.

**Functions and variables:**
- Components and exported functions use PascalCase for components and camelCase for helpers/hooks, for example `ThemeProvider`, `useTheme`, `useScrollReveal`, and `handleScroll`.
- Constants use uppercase snake_case when module-level static data is immutable, as with `NAV_LINKS` in `src/components/Navbar.tsx` and `LINKS` in `src/components/Contact.tsx`.
- State setters follow React conventions, such as `setScrolled`, `setActiveSection`, and `setMobileOpen` in `src/components/Navbar.tsx`.
- DOM ids and route anchors use lowercase kebab-free section names such as `about`, `experience`, `openSource`, and `contact`.

**Types:**
- Interfaces describe component props and option objects, for example `IconProps` in `src/components/Icons.tsx` and `ScrollRevealOptions` in `src/hooks/useScrollReveal.ts`.
- Union types are used for constrained state, for example `Theme = "light" | "dark"` in `src/components/ThemeProvider.tsx`.

## Code Style

**Formatting:**
- The repository does not contain a Prettier configuration or standalone formatter script. Formatting is manually maintained.
- Source uses two-space indentation, semicolon termination, double-quoted strings, and trailing commas in multiline arrays and objects, as shown in `src/app/layout.tsx` and `src/components/Navbar.tsx`.
- JSX attributes are expanded over multiple lines for long elements, and Tailwind utility strings may span several lines with long conditional expressions.
- Global and reusable CSS is in `src/app/globals.css`; component styling primarily uses Tailwind CSS 4 utility classes with CSS custom properties and a few semantic utility classes.

**Linting:**
- ESLint 9 is configured through `eslint.config.mjs` with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- Generated Next.js directories and files are ignored: `.next/**`, `out/**`, `build/**`, and `next-env.d.ts`.
- Run `npm run lint` for ESLint checks. Run `npm run build` for production build and framework type validation. There is no formatting script in `package.json`.

**Tailwind CSS:**
- Tailwind CSS 4 is enabled through `@tailwindcss/postcss` in `postcss.config.mjs` and `@import "tailwindcss";` in `src/app/globals.css`.
- Theme values are exposed as CSS variables such as `--color-bg`, `--color-accent`, and `--font-serif` in `src/app/globals.css`, and consumed inside Tailwind arbitrary-value syntax.
- Responsive behavior uses Tailwind breakpoint prefixes such as `md:`, `sm:`, and `lg:`; motion and layout defaults are kept in JSX or global CSS rather than utility libraries.

## Import Organization

**Order:**
1. Framework and type imports first, such as `import type { Metadata } from "next"` in `src/app/layout.tsx`.
2. React hooks and framework APIs next.
3. Internal aliases and local modules after framework imports.
4. CSS imports at the top level of layout modules, for example `src/app/layout.tsx`.

**Path Aliases:**
- `@/*` maps to `./src/*` in `tsconfig.json`.
- Internal imports use aliases for components, hooks, and library modules, for example `@/components/Navbar` in `src/app/page.tsx` and `@/hooks/useScrollReveal` in `src/components/Contact.tsx`.
- Avoid introducing relative imports when an existing `@/` alias is available.

## Error Handling

- Browser-only code must guard unavailable APIs or feature support. `src/app/layout.tsx` wraps theme access in `try/catch` and silently falls back for storage or media-query failures.
- The theme provider tolerates browser storage and media-query APIs through client-only lifecycle code in `src/components/ThemeProvider.tsx`; SSR is handled with `getServerSnapshot()`.
- Effects perform cleanup for event listeners, observers, timers, and body styles, as demonstrated by `src/components/Navbar.tsx` and `src/hooks/useScrollReveal.ts`.
- API-route and external-data modules should not assume success without handling failures. `src/app/api/contact/route.ts` and `src/lib/github.ts` currently contain no implementation or error handling and should establish explicit error responses or fallbacks when implemented.
- Optional UI behavior prefers early returns and observer availability checks, for example `if (!node) return` in `src/hooks/useScrollReveal.ts`.

## Logging

**Framework:** No logging framework is configured.

**Patterns:**
- Logging is not used in the inspected application source.
- Do not add routine `console.log` calls to UI code; surface user-facing failures and server/API failures through explicit state or HTTP responses instead.

## Comments

**When to Comment:**
- Comments mark section boundaries and non-obvious intent, such as theme fallback initialization in `src/app/layout.tsx`, scroll listener optimization in `src/components/Navbar.tsx`, and CSS theme sections in `src/app/globals.css`.
- Prefer focused comments for browser APIs, accessibility behavior, animation timing, and cleanup logic.

**JSDoc/TSDoc:**
- JSDoc/TSDoc is not used in the current source.

## Function and Module Design

**Size:** Components are kept as self-contained route sections or reusable UI units. Larger components such as `src/components/Navbar.tsx` and `src/components/Experience.tsx` combine rendering with local behavior and static module-level data.

**Parameters:** Hooks expose small option interfaces with defaults, as in `useScrollReveal(options: ScrollRevealOptions = {})`. Component props are avoided for simple page sections and use destructured typed props for providers and icon helpers.

**Return Values:** Hooks return the DOM ref or state/value exposed by the abstraction, and components return JSX fragments or elements.

**Exports:** Route components use default exports; reusable utilities, providers, hooks, and icons use named exports.

**Barrel Files:** Barrel files are not used. Imports point directly to feature components or modules.

---

*Convention analysis: 2026-12-14*
