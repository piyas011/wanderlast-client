<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Repo

Single Next.js 16 app (App Router), bootstrapped with create-next-app. No monorepo, no test suite, no CI, no pre-commit.

## Commands (run from repo root)

- `npm run dev` — dev server at http://localhost:3000
- `npm run build` — production build
- `npm run start` — production server; requires `build` first
- `npm run lint` — ESLint v9 flat config (`eslint-config-next`: core-web-vitals + TypeScript rules)
- `npx tsc --noEmit` — typecheck (no `typecheck` script exists; tsconfig already has `noEmit: true`)

There is no `npm test` and no test files. Do not run it.

## Conventions

- App Router entrypoints: `src/app/layout.tsx` (root), `src/app/page.tsx` (home), `src/app/globals.css` (Tailwind CSS v4).
- Path alias `@/*` → `./src/*` (tsconfig `paths`).
- UI: `src/components/ui/*` (shadcn-style via `@base-ui/react`); `src/lib/utils.ts` re-exports `cn` from the `cn` package; icons from `lucide-react`.
- Components are React Server Components by default (`components.json: "rsc": true`); add `"use client"` only when needed.

## next.config.ts flags

- `reactCompiler: true` (React Compiler via `babel-plugin-react-compiler`)
- `cacheComponents: true`, `partialPrefetching: true`
- Turbopack CSS rule uses `@tailwindcss/turbopack` loader

## Environment / deploy

- `.env*` is gitignored; no env-loading setup or required vars in this repo.
- Deploy: Vercel (per README), or `npm run build && npm run start` locally.
