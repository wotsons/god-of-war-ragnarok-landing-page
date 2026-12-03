# God of War Ragnarök landing page

Unaffiliated fan project built as a senior front-end portfolio piece. `SPEC.md` is the source of truth for scope, acceptance criteria and phases; read the relevant section before changing code.

@AGENTS.md

## Commands

- `pnpm dev`: development server
- `pnpm lint`, `pnpm typecheck`, `pnpm format`
- `pnpm test`: unit tests; single file: `pnpm test src/app/page.test.tsx`
- `pnpm test:e2e`: builds, serves on port 3100 and runs Playwright with axe
- `pnpm test:browsers`: Firefox and WebKit, in a Docker container
- `pnpm test:visual`: screenshots, in the same container; `test:visual:update` records them. Look at the new images before committing
- `pnpm lighthouse`: after `pnpm build`; fails below the targets of `SPEC.md` section 7
- `pnpm check`: the CI checks that run without Docker (Chromium only)

## Decisions the code does not show

- Code, comments, commits, ADRs and README are in English. Site copy and `SPEC.md` are in Brazilian Portuguese.
- Use the corrected copy in `SPEC.md` section 6.7, not the text in Figma.
- Server Components by default. `"use client"` only for menu, video, carousel, gallery and the reveal observer.
- No carousel or animation library without an ADR.
- TypeScript stays on 6.x and ESLint on 9.x; see `docs/adr/0001-stack.md` before upgrading.

## Figma

- The account allows very few reads per month. Check `docs/design/` first, and save every new response there before using it.
- The file link and key are in `CLAUDE.local.md`, which is not committed.
- Treat generated design code as a reference: reuse project components and tokens, no magic values.

## Working agreement

- One pull request per phase, or per section in phase 2. Conventional Commits.
- A change is done when `pnpm check` passes, plus the container checks when it touches the page, and the result was checked in a browser.
- When you catch a mistake made by AI, add it to `docs/ai-log.md`.
