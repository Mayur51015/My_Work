<!-- refreshed: 2026-12-14 -->
# Architecture

**Analysis Date:** 2026-12-14

## System Overview

```text
Next.js App Router entry
  `src/app/layout.tsx`
      |
      +--> global metadata, Inter/Lora fonts, theme bootstrap
      +--> `ThemeProvider` at `src/components/ThemeProvider.tsx`
      |
      v
  `src/app/page.tsx` (/)
      |
      +--> ScrollProgress + Navbar
      +--> <main> portfolio sections
      |     Hero -> About -> Skills -> Experience -> Education
      |     -> OpenSource -> Certifications -> Contact
      +--> Footer

Client interactions
  `src/components/*.tsx` + `src/hooks/useScrollReveal.ts`
      |
      +--> local React state
      +--> browser IntersectionObserver / scroll listeners
      +--> ThemeContext backed by localStorage

Static assets
  `public/` -> images and PDFs consumed by components
```

## Component Responsibilities

| Component | Responsibility | File |
|-----------|----------------|------|
| Root layout | Defines document structure, metadata, fonts, global CSS, initial theme bootstrap, and the root provider boundary | `src/app/layout.tsx` |
| Home route | Composes the single-page portfolio in navigation order | `src/app/page.tsx` |
| Theme provider | Owns theme state and exposes `useTheme()` through React context | `src/components/ThemeProvider.tsx` |
| Navigation | Renders desktop/mobile navigation, section state, scroll state, mobile menu state, and theme controls | `src/components/Navbar.tsx` |
| Portfolio sections | Render hero, biography, skills, experience, education, open-source, certifications, and contact content | `src/components/Hero.tsx`, `src/components/About.tsx`, `src/components/Skills.tsx`, `src/components/Experience.tsx`, `src/components/Education.tsx`, `src/components/OpenSource.tsx`, `src/components/Certifications.tsx`, `src/components/Contact.tsx` |
| Scroll progress | Tracks document scroll position and updates a client-side progress indicator | `src/components/ScrollProgress.tsx` |
| Footer | Renders closing content and portfolio links | `src/components/Footer.tsx` |
| Icon module | Provides reusable inline SVG icon components | `src/components/Icons.tsx` |
| Reveal hook | Adds reveal behavior through `IntersectionObserver` and reduced-motion handling | `src/hooks/useScrollReveal.ts` |

## Pattern Overview

**Overall:** App Router single-page application with client-enhanced presentation components.

**Key Characteristics:**
- `src/app/page.tsx` is the only rendered application page and is composed from section components.
- Most portfolio sections declare `"use client"` for DOM observers, state, and browser event handling.
- Styling is centralized in `src/app/globals.css` with Tailwind CSS 4 theme variables and component-level utility classes.
- The application has no application database or shared server-side data layer; content is embedded in components or intended for simple static modules.
- Alias imports use `@/*` for all code rooted at `src/` (`tsconfig.json`).

## Layers

**App Router shell:**
- Purpose: Defines framework routes, metadata, layout, and framework-generated metadata endpoints.
- Location: `src/app/`
- Contains: Root layout, home page, global CSS, favicon, and route-special files.
- Depends on: Component modules and public assets.
- Used by: The Next.js runtime and browser.

**Presentation components:**
- Purpose: Renders navigation, portfolio sections, icons, footer, and progress UI.
- Location: `src/components/`
- Contains: One primary export per component and mostly component-local content arrays.
- Depends on: React hooks, `ThemeProvider`, `useScrollReveal`, icon components, and public assets.
- Used by: `src/app/page.tsx` and one another where providers/hooks require them.

**Browser behavior hooks:**
- Purpose: Encapsulates reusable client-only browser behavior.
- Location: `src/hooks/useScrollReveal.ts`
- Contains: One generic `useScrollReveal` hook.
- Depends on: React refs/effects and browser `IntersectionObserver`.
- Used by: Reveal-enabled section and footer components.

**Data and utility boundaries:**
- Purpose: Reserved for portfolio/static data and integration helpers.
- Location: `src/data/portfolio.ts`, `src/lib/github.ts`
- Contains: Both files are currently empty placeholders.
- Depends on: No active consumers currently.
- Used by: No active application modules currently.

**Static assets:**
- Purpose: Stores profile, project, resume, favicon, and generic public files.
- Location: `public/`
- Contains: Images under `public/images/`, PDF resumes at `public/Mayur_Khandare_Resume.pdf` and `public/resume.pdf`, and framework/sample SVG files.
- Depends on: No runtime dependency.
- Used by: Section components through public URLs.

## Data Flow

### Initial Page Load

1. Next.js renders `src/app/layout.tsx` as the root document and loads metadata and fonts.
2. `src/app/layout.tsx` inserts a synchronous theme script that reads `localStorage` or `matchMedia` and sets `data-theme` on `<html>`.
3. `ThemeProvider` at `src/components/ThemeProvider.tsx` mounts, reads the browser theme through `useSyncExternalStore`, and wraps all route content.
4. `src/app/page.tsx` renders `ScrollProgress`, `Navbar`, all portfolio sections, and `Footer`.
5. Section components render their component-local arrays or literals and attach browser behavior where marked `"use client"`.

### Theme State Flow

1. `src/components/Navbar.tsx` calls `useTheme()` and binds theme toggles to `toggleTheme`.
2. `toggleTheme` in `src/components/ThemeProvider.tsx` updates `localStorage`, sets `data-theme`, and dispatches `theme-change`.
3. `useSyncExternalStore` subscriptions include storage, custom `theme-change`, and system-color-scheme changes.
4. CSS in `src/app/globals.css` applies light or dark CSS custom properties from `[data-theme="dark"]`.

**State Management:**
- Local component state is used for navbar scroll/menu/active-section behavior and experience UI state.
- Theme state is the only cross-component shared state and is provided through `ThemeContext`.
- Scroll reveal state is DOM class state (`visible`) managed inside `useScrollReveal`.
- There is no Redux, Zustand, server store, or external client cache in the active implementation.

## Routes

**Public route:**
- Location: `src/app/page.tsx`
- URL: `/`
- Responsibilities: Renders the complete portfolio with anchor navigation to `#about`, `#skills`, `#experience`, `#education`, `#opensource`, `#certifications`, and `#contact`.

**Metadata routes/files:**
- `src/app/opengraph-image.tsx`: currently an empty file and defines no active Open Graph image export.
- `src/app/sitemap.ts`: currently an empty file and defines no active sitemap.
- `src/app/robots.ts`: currently an empty file and defines no active robots metadata.
- `src/app/favicon.ico`: static favicon asset.

**API routes:**
- `src/app/api/contact/route.ts`: currently an empty file and has no active HTTP handlers.
- No contact form or server endpoint is active in the mapped implementation.

## Key Abstractions

**Root provider boundary:**
- Purpose: Wraps route output with theme context and owns cross-page browser theme behavior.
- Examples: `src/app/layout.tsx`, `src/components/ThemeProvider.tsx`
- Pattern: React Context plus `useSyncExternalStore`.

**Section composition:**
- Purpose: Splits one large page into independently maintained portfolio sections.
- Examples: `src/components/Hero.tsx` through `src/components/Contact.tsx`
- Pattern: Stateless/default-export section components; arrays may be module-local for repeated content.

**Reusable reveal behavior:**
- Purpose: Keeps IntersectionObserver and reduced-motion logic out of section components.
- Examples: `src/hooks/useScrollReveal.ts`
- Pattern: Generic React ref hook.

**Asset boundary:**
- Purpose: Separates public static media from source code.
- Examples: `public/images/`, `public/Mayur_Khandare_Resume.pdf`
- Pattern: URL-addressed static files.

## Entry Points

**Root layout:**
- Location: `src/app/layout.tsx`
- Triggers: Every route render in the App Router.
- Responsibilities: Document setup, global CSS, fonts, metadata, theme bootstrap, and provider wrapping.

**Home page:**
- Location: `src/app/page.tsx`
- Triggers: Request for `/`.
- Responsibilities: Composes the full portfolio page.

**Package scripts:**
- Location: `package.json`
- Triggers: `npm run dev`, `npm run build`, `npm run start`, or `npm run lint`.
- Responsibilities: Next.js development, production build/start, and ESLint validation.

## Architectural Constraints

- **Rendering model:** Primarily static App Router composition with client components for browser behavior.
- **Threading:** Browser event loop for scroll/IntersectionObserver/theme behavior; no application worker/thread model.
- **Global state:** The theme context in `src/components/ThemeProvider.tsx` is the only shared global UI state.
- **Circular imports:** None detected in the mapped active imports.
- **Module boundary:** Components import through the `@/*` alias; no package/barrel layer is present.
- **Server boundary:** No active route handlers or server data access are implemented.

## Anti-Patterns

### Treating Empty Placeholder Modules as Implemented Boundaries

**What happens:** `src/data/portfolio.ts`, `src/lib/github.ts`, and several route files exist but contain no exports or route logic.
**Why it's wrong:** Future changes may assume they provide active data or integrations when they do not.
**Do this instead:** Implement and document a module before adding consumers, or remove stale placeholders if they are not needed.

### Adding Application Data to the Wrong Layer

**What happens:** Component-local arrays currently hold experience, certification, skill, and open-source content.
**Why it's wrong:** A shared data fetch or centralized content module would diverge from the actual component-local pattern.
**Do this instead:** Keep static component content local unless it is genuinely shared; centralize only in `src/data/portfolio.ts` after that module is implemented and its consumers are defined.

## Error Handling

**Strategy:** Browser-side components rely on DOM APIs and React rendering; no centralized application error boundary or API error layer is active.

**Patterns:**
- Theme bootstrap catches `localStorage`/`matchMedia` access failures and leaves the theme unset.
- Navbar and reveal hooks check for unavailable nodes before observing or changing DOM state.
- Empty utility and route modules contain no active error handling.

## Cross-Cutting Concerns

**Logging:** No application logging framework or explicit runtime logging layer is detected.
**Validation:** No shared validation library or active API request validation is present.
**Authentication:** No authentication provider or identity flow is implemented.

---

*Architecture analysis: 2026-12-14*
