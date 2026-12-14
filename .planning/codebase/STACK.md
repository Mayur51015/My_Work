# Technology Stack

**Analysis Date:** 2026-12-14

## Languages

**Primary:**
- TypeScript 5.x - Application, components, route modules, and configuration under `src/` and `*.ts`/`*.tsx` configuration files
- CSS - Global Tailwind-enabled styles in `src/app/globals.css`

**Secondary:**
- JavaScript - ESLint and PostCSS configuration in `eslint.config.mjs` and `postcss.config.mjs`
- HTML/JSX - Rendered through React JSX/TSX components in `src/app/` and `src/components/`

## Runtime

**Environment:**
- Node.js - No exact Node.js version is pinned; no `.nvmrc` or `.node-version` file is present
- Browser - Client-side React behavior runs in the browser

**Package Manager:**
- npm - `package-lock.json` is present with lockfile version 3
- Alternate package commands are documented in `README.md` for Yarn, pnpm, and Bun

## Frameworks

**Core:**
- Next.js 16.3.5 - App Router framework and application server in `src/app/`
- React 19.2.8 - Component and rendering runtime
- React DOM 19.2.8 - DOM rendering support

**Testing:**
- No test runner or test framework is declared in `package.json`

**Build/Dev:**
- TypeScript 5.x - Strict, no-emission type checking for Next.js
- Tailwind CSS 4 - Utility CSS framework integrated through `@tailwindcss/postcss`
- ESLint 9 - Linting with Next.js core web vitals and TypeScript rules
- PostCSS - Build integration configured in `postcss.config.mjs`

## Key Dependencies

**Critical:**
- `next` 16.3.5 - Routing, rendering, metadata, fonts, API routes, and build tooling; declared in `package.json`
- `react` 19.2.8 - UI component runtime; declared in `package.json`
- `react-dom` 19.2.8 - Browser rendering integration; declared in `package.json`

**Infrastructure:**
- `tailwindcss` 4.x - Utility CSS generation
- `@tailwindcss/postcss` 4.x - Tailwind PostCSS integration
- `eslint-config-next` 16.3.5 - Next.js lint presets
- `@types/node` 20.x - Node.js type declarations
- `@types/react` 19.x - React type declarations
- `@types/react-dom` 19.x - React DOM type declarations

## Scripts

**Package scripts:**
- `npm run dev` - Starts Next.js development server
- `npm run build` - Creates a production Next.js build
- `npm run start` - Starts the built Next.js application
- `npm run lint` - Runs ESLint

**Manifest:**
- All scripts and dependencies are declared in `package.json`
- Exact resolved dependency versions are recorded in `package-lock.json`

## Configuration

**Environment:**
- `.env.example` exists but is empty
- No `process.env` usage is detected under `src/`
- No required environment variable names are declared

**Build:**
- `tsconfig.json` - Strict TypeScript, ES2017 target, bundler module resolution, `@/*` alias to `src/*`, no emit
- `next.config.ts` - Next.js configuration object; currently no custom options
- `postcss.config.mjs` - Enables `@tailwindcss/postcss`
- `eslint.config.mjs` - Uses Next.js core-web-vitals and TypeScript ESLint presets
- `next-env.d.ts` - Generated Next.js type declarations

**Styling:**
- Tailwind CSS 4 is configured through `postcss.config.mjs`
- Global styles and theme variables are in `src/app/globals.css`
- Fonts are loaded with `next/font/google` in `src/app/layout.tsx`

## Platform Requirements

**Development:**
- npm and a Node.js environment capable of running Next.js 16
- Exact Node.js minimum or supported version is not explicitly pinned

**Production:**
- Next.js application server or platform supporting `next build` and `next start`
- `README.md` identifies Vercel as the recommended deployment platform
- No repository-specific Vercel, Docker, Netlify, or other deployment configuration file is present

---

*Stack analysis: 2026-12-14*
