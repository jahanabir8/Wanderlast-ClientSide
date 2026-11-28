<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# WanderLust

Next.js 16.4 App Router UI scaffold. The only route is the default create-next-app `app/page.tsx`, with `app/layout.tsx` as the root layout; there is no API, database, auth, test suite, CI, or git repository yet.

## Commands

- Use npm: only `package-lock.json` exists. The README's yarn/pnpm/bun snippets are create-next-app boilerplate.
- `npm run dev` — Turbopack dev server on :3000. Turbopack is the default in Next 16; don't add `--turbopack`.
- `npm run build` — production build and the only full TypeScript check. Use this to verify changes.
- `npm run start` — serves the production build; run `npm run build` first.
- `npm run lint` — flat-config ESLint over the repo. It currently fails on two pre-existing generated files: `components/ui/carousel.tsx:98` and `hooks/use-mobile.ts:14` (`react-hooks/set-state-in-effect`). `npm run build` passes; don't report these as new regressions.
- No test runner or separate `typecheck` script exists. Next 16 requires Node >=20.9.

## Framework notes

- `next.config.ts` enables `cacheComponents` + `partialPrefetching` (set together). Data fetching is dynamic by default; use `"use cache"` to cache, and wrap uncached data access in `<Suspense>` or prerendering reports a blocking error. The `runtime` route config is unsupported; `instant` segment config is available.
- Route props use generated types (`LayoutProps<"/">`, `PageProps<"/route">`). Don't hand-write `params`/`searchParams`; they are Promises.
- Tailwind v4 is CSS-first: keep the `app/globals.css` import chain (`tailwindcss`, `tw-animate-css`, `shadcn/tailwind.css`) and put tokens/theme in `@theme inline`, `:root`, `.dark`. There is no `tailwind.config.*`; don't add one. CSS runs through the `@tailwindcss/turbopack` loader in `next.config.ts`, not PostCSS.
- `@/*` maps to the repo root.
- Next 16 renames: `middleware` is now `proxy`; `next lint` is gone (use the ESLint CLI). Bundled version-matched docs are in `node_modules/next/dist/docs/`.

## UI kit

- `components.json` uses shadcn style `base-nova`; primitives are built on `@base-ui/react`, not Radix. Check `components/ui/` first — 60+ components are already installed.
- Add components with `npx shadcn add <name>` (shadcn 4.23.1 is a local dependency) and keep the `base-nova` style.
- Import `cn` from `"cn"` (as the generated components do) or `@/lib/utils`; do not add `clsx`/`tailwind-merge`.
- Files under `components/ui/`, `hooks/`, and `lib/` follow shadcn's no-semicolon style; `app/` uses semicolons. Match the file being edited.
- `lib/highlighter.tsx` is a lazy Shiki singleton (JS regex engine). Add new languages to both the `languages` and `aliases` maps; `hooks/use-highlighted-code.ts` consumes it.
