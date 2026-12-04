# God of War Ragnarök landing page

A senior front-end portfolio project: a Figma design turned into an accessible, fast and tested page, using an AI-assisted workflow that is versioned alongside the code.

**[See the live page](https://gow-ragnarok-six.vercel.app)** (in Brazilian Portuguese)

> Unaffiliated, non-commercial fan project. God of War and related images and trademarks belong to their owners.

![Hero section of the page at 1280px](tests/visual/__screenshots__/1280/hero.png)

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Vitest, Playwright, axe and Lighthouse CI.

## Results

| Lighthouse, mobile                            | Result  |
| --------------------------------------------- | ------- |
| Performance                                   | 92      |
| Accessibility, best practices, SEO            | 100     |
| Largest Contentful Paint (applied throttling) | 1.77 s  |
| Cumulative Layout Shift                       | 0       |
| JavaScript transferred                        | 148 KiB |

Measured in CI on 2026-12-03. The simulated LCP is 3.36 s: see [how these were measured](docs/metrics.md).

## Decisions and problems worth reading

- **Motion without a library.** Entrances, hover effects and the endless hero slide use CSS, scroll snap and a small observer ([ADR 2](docs/adr/0002-motion.md)). The slide pauses on pointer, focus, off screen and hidden tabs, and starts paused under reduced motion.
- **Measuring LCP.** Simulated and applied throttling disagreed by more than a second. The target stayed; the method changed, and the trade-off is written down ([ADR 3](docs/adr/0003-lcp.md)).
- **The video costs nothing until asked.** The page makes no request to YouTube before the click, and a test holds that.
- **A second browser engine found a real bug.** Shift+Tab skipped the video player in Firefox; the dialog now guides the focus into the frame backwards.
- **The design is desktop only.** Layouts below it, the footer and the corrected copy are decisions of this project, recorded in the [specification](SPEC.md).

## Working with AI

The code was written with Claude Code, with the specification as the contract, a plan approved before each phase and one pull request per phase or section.

- [`docs/ai-log.md`](docs/ai-log.md) records the AI's mistakes, how each was caught and the fix. For example: a default screenshot tolerance that let a changed brand color pass (caught by breaking a color on purpose), and artwork that could be scrolled sideways (caught by the first visual baselines).
- Mistakes were caught by tests, by screenshots, by reading diffs and by a person using the page.
- [`CLAUDE.md`](CLAUDE.md) holds the commands and the decisions the code does not show.
- [`.claude/`](.claude/) has path rules, a section skill, two read-only reviewer agents and formatting and type check hooks. **These were added at the end, in phase 4: the sections were not built with them.**

## Limitations

- The snow and fog on the hero cannot be paused, which fails WCAG 2.2.2; they are absent under reduced motion ([ADR 2](docs/adr/0002-motion.md)).
- The [manual tests](docs/manual-tests.md) (screen reader, real phone, Edge, Safari) are not done. Automated accessibility checks do not replace them.
- Playwright's WebKit is not Safari.
- There is no field data, so INP is unknown.
- [Acceptance criteria](docs/acceptance.md): most are covered by tests; a few were checked only by reading the code.

## Getting started

Requires Node 26 and pnpm 10.

```bash
pnpm install
pnpm exec playwright install --with-deps chromium
pnpm dev
```

## Scripts

| Command              | What it does                                 |
| -------------------- | -------------------------------------------- |
| `pnpm dev`           | Development server                           |
| `pnpm build`         | Production build                             |
| `pnpm lint`          | ESLint, including strict accessibility rules |
| `pnpm typecheck`     | Route types and TypeScript                   |
| `pnpm test`          | Unit tests                                   |
| `pnpm storybook`     | Component workshop on port 6006              |
| `pnpm test:e2e`      | Browser and accessibility tests              |
| `pnpm check`         | Checks that do not need Docker               |
| `pnpm test:browsers` | Firefox and WebKit, in a container           |
| `pnpm test:visual`   | Screenshot comparison, in a container        |
| `pnpm lighthouse`    | Performance budgets, after a build           |

## Documentation

- [Specification](SPEC.md) (Portuguese)
- [Measured results](docs/metrics.md)
- [Acceptance check](docs/acceptance.md) (Portuguese)
- [Manual test script](docs/manual-tests.md) (Portuguese)
- [Design reference](docs/design/README.md) (Portuguese)
- [Architecture decisions](docs/adr/)
- [AI mistake log](docs/ai-log.md)
- [Instructions for Claude Code](CLAUDE.md)

## Credits

Design: [Landing Page God of War](https://www.figma.com/community/file/1181985322874464822/landing-page-god-of-war) by [Matheus Vieira](https://www.figma.com/@matheusdias20) on Figma Community, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This project adapts the design; the planned changes are described in the [specification](SPEC.md).

## License

The source code is released under the [MIT License](LICENSE). That license does not cover the design, the images (including the design capture in `docs/design/`) or the God of War name and trademarks, which belong to their respective owners.
