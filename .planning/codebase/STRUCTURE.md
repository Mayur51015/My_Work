# Codebase Structure

**Analysis Date:** 2026-12-14

## Directory Layout

```text
portfolio/
├── src/
│   ├── app/             # App Router routes, layout, metadata, and global styles
│   │   └── api/         # Route-handler location
│   ├── components/      # React UI components and theme provider
│   ├── data/            # Reserved static content boundary
│   ├── hooks/           # Reusable client-side React hooks
│   └── lib/             # Reserved integration/helper boundary
├── public/              # Static images, PDFs, favicon assets, and public SVG files
├── .planning/codebase/   # Generated architecture and structure documents
├── package.json         # Next.js scripts and dependencies
├── tsconfig.json        # Strict TypeScript and `@/*` alias configuration
├── next.config.ts       # Next.js configuration
├── postcss.config.mjs   # Tailwind/PostCSS configuration
├── eslint.config.mjs    # ESLint configuration
└── README.md            # Project setup documentation
```

## Directory Purposes

**`src/app/`:**
- Purpose: Contains Next.js App Router entry points and framework conventions.
- Contains: `layout.tsx`, `page.tsx`, global CSS, favicon, image/sitemap/robots modules, and API route folders.
- Key files: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`

**`src/app/api/contact/`:**
- Purpose: Reserved contact API route location.
- Contains: `route.ts`, currently empty.
- Key files: `src/app/api/contact/route.ts`

**`src/components/`:**
- Purpose: Owns all visible portfolio UI and reusable presentation primitives.
- Contains: Page section components, navbar/footer, scroll progress, icons, and theme provider.
- Key files: `src/components/Navbar.tsx`, `src/components/Hero.tsx`, `src/components/Experience.tsx`, `src/components/ThemeProvider.tsx`

**`src/hooks/`:**
- Purpose: Holds reusable browser-oriented React hooks.
- Contains: Scroll reveal behavior.
- Key files: `src/hooks/useScrollReveal.ts`

**`src/data/`:**
- Purpose: Reserved for shared portfolio content.
- Contains: `portfolio.ts`, currently empty.
- Key files: `src/data/portfolio.ts`

**`src/lib/`:**
- Purpose: Reserved for integration or utility code.
- Contains: `github.ts`, currently empty.
- Key files: `src/lib/github.ts`

**`public/`:**
- Purpose: Serves static files without a Next.js import.
- Contains: Profile and project images, resume PDFs, and generic SVG assets.
- Key files: `public/images/mayur-profile.jpg`, `public/images/projects/`, `public/Mayur_Khandare_Resume.pdf`

**`.planning/codebase/`:**
- Purpose: Stores codebase maps consumed by GSD planning and execution workflows.
- Contains: Architecture and structure documents for this mapping scope.
- Key files: `.planning/codebase/ARCHITECTURE.md`, `.planning/codebase/STRUCTURE.md`

## Key File Locations

**Entry Points:**
- `src/app/layout.tsx`: Root document, metadata, font setup, global CSS, theme bootstrap, and provider boundary.
- `src/app/page.tsx`: `/` route composition and the complete portfolio page.
- `package.json`: Development/build/lint/start commands.

**Configuration:**
- `tsconfig.json`: Strict TypeScript, `@/* -> ./src/*` alias, App Router and DOM types.
- `next.config.ts`: Next.js configuration; currently no custom options.
- `postcss.config.mjs`: Tailwind/PostCSS pipeline configuration.
- `eslint.config.mjs`: Next.js and TypeScript lint configuration.
- `src/app/globals.css`: Tailwind import, theme tokens, base styles, keyframes, and reveal styles.

**Core Logic:**
- `src/components/ThemeProvider.tsx`: Theme context and browser persistence.
- `src/components/Navbar.tsx`: Scroll, section-spy, mobile menu, and theme UI behavior.
- `src/hooks/useScrollReveal.ts`: IntersectionObserver reveal behavior.
- `src/components/Experience.tsx`: Experience content and expandable/stateful presentation.

**Testing:**
- No test directories or test runner configuration were detected.

## Naming Conventions

**Files:**
- React components use PascalCase: `ThemeProvider.tsx`, `Contact.tsx`, `Experience.tsx`.
- Hooks use camelCase and begin with `use`: `useScrollReveal.ts`.
- App Router conventions use reserved lowercase names: `layout.tsx`, `page.tsx`, `route.ts`, `sitemap.ts`, `robots.ts`.
- Static assets use kebab-case or descriptive names: `public/images/projects/weather-app.webp`.

**Directories:**
- App Router directories mirror routes, for example `src/app/api/contact/`.
- Source feature folders use lowercase plural or role names: `components`, `hooks`, `data`, `lib`.
- Public assets are grouped by media purpose: `public/images/projects/`.

**Exports:**
- Components are default exports from their component file.
- `ThemeProvider` and `useTheme` are named exports.
- Icon helpers are named exports from `src/components/Icons.tsx`.

## Routes and Anchors

**Route tree:**
- `/`: `src/app/page.tsx`
- `/api/contact`: reserved by `src/app/api/contact/route.ts`, but has no active handler
- `/opengraph-image` convention: reserved by `src/app/opengraph-image.tsx`, but empty
- `/sitemap.xml`: reserved intent in `src/app/sitemap.ts`, but empty
- `/robots.txt`: reserved intent in `src/app/robots.ts`, but empty

**Page anchor sections:**
- `#about`: `src/components/About.tsx`
- `#skills`: `src/components/Skills.tsx`
- `#experience`: `src/components/Experience.tsx`
- `#education`: `src/components/Education.tsx`
- `#opensource`: `src/components/OpenSource.tsx`
- `#certifications`: `src/components/Certifications.tsx`
- `#contact`: `src/components/Contact.tsx`

Navigation is implemented as in-page hash navigation; there are no additional Next.js page routes.

## Where to Add New Code

**New Portfolio Section:**
- Implementation: add a component at `src/components/<SectionName>.tsx`.
- Page composition: import and place it in `src/app/page.tsx`.
- Navigation: add a matching `id` and navbar entry in `src/components/Navbar.tsx`.
- Tests: no test location is configured; co-locate only if a test framework is introduced.

**New Component/Module:**
- UI component: `src/components/`.
- Reusable browser hook: `src/hooks/`.
- Shared static content: first implement `src/data/portfolio.ts`; otherwise keep content local to avoid a premature abstraction.
- External integration helper: `src/lib/` after implementing and defining the boundary.
- API route: `src/app/api/<resource>/route.ts`.

**New Public Asset:**
- Profile or section image: `public/images/`.
- Project image: `public/images/projects/`.
- Downloadable document: `public/` at the root.

**Utilities:**
- Shared React helpers: `src/hooks/` or `src/components/` depending on whether the abstraction is hook-like or UI-like.
- Shared non-React logic: `src/lib/`.

## Module and Import Boundaries

- Application imports should use `@/*` aliases configured in `tsconfig.json`, for example `@/components/Navbar`.
- `src/app/` owns route composition and framework metadata; it should remain thin.
- `src/components/` owns UI and component-local state.
- `src/hooks/` owns reusable browser behavior and must remain independent of page composition.
- `src/data/` and `src/lib/` are currently placeholder boundaries with no active imports.
- Public URLs are used for `public/` assets; no runtime data/store layer is currently active.

## Special Directories

**`.next/`:**
- Purpose: Next.js build and development output.
- Generated: Yes
- Committed: Present in the workspace but should be ignored as generated output.

**`node_modules/`:**
- Purpose: Installed npm dependencies.
- Generated: Yes
- Committed: No

**`public/`:**
- Purpose: Files served directly by Next.js.
- Generated: No
- Committed: Yes

**`.planning/codebase/`:**
- Purpose: GSD codebase mapping documents.
- Generated: Yes
- Committed: Repository policy determines final commit state.

**`src/app/api/`:**
- Purpose: App Router server route handlers.
- Generated: No
- Committed: Yes
- Status: Current contact route file is empty.

---

*Structure analysis: 2026-12-14*
