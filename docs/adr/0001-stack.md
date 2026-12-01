# ADR 0001: Stack and tool versions

- Status: accepted
- Date: 2026-12-01

## Context

A single, mostly static landing page that also has to show the practices asked of a senior front-end developer.

## Decision

Next.js 16 (App Router), React 19, TypeScript 6 in strict mode, Tailwind CSS 4, Vitest, Testing Library, Playwright with axe, ESLint 9, Prettier, pnpm 10 and Node 26.

## Next.js or Astro

Astro would also serve a static page well, likely with less client JavaScript; that was not measured here. Next.js was chosen because it matches the roles this portfolio targets and covers image and font optimisation.

The cost, measured on the placeholder page of the production build: **131.7 KiB of gzipped JavaScript** across 5 scripts (`noModule` polyfills excluded, gzip level 9).

JavaScript budget for the finished page: **170 KiB gzipped**. It will be enforced in phase 3.

## TypeScript 6 instead of 7

`typescript-eslint` 8.74.0 declares `typescript >=4.8.4 <6.1.0`, so TypeScript 7 would leave type-aware linting unsupported. Revisit when that range includes 7.

## ESLint 9 instead of 10

ESLint 9 is reported as deprecated on install. In a trial with ESLint 10, `pnpm lint` passed on the phase 0 files, but plugins used by `eslint-config-next` do not declare support for it. A passing run on so little code is weak evidence, so the project stays on 9 until the plugins declare support.

## Storybook 10.6

The specification names Storybook 10.6. Version 11.0.0 was published on the day Storybook was added, so the project pins `~10.6.10`. It runs on Vite (`@storybook/nextjs-vite`) and compiles Tailwind with `@tailwindcss/vite`, while the app keeps the Turbopack loader. Installing it reports one unmet peer: `tsconfck`, a transitive dependency, declares TypeScript 5 only.

## Template defaults kept

`cacheComponents`, `partialPrefetching` and the Turbopack Tailwind loader come from `create-next-app` 16.4.6. The build prerenders every route as static content.
