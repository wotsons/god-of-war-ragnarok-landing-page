# God of War Ragnarök landing page

A senior front-end portfolio project: a Figma design turned into an accessible, fast and tested page, using an AI-assisted workflow that is versioned alongside the code.

> Unaffiliated, non-commercial fan project. God of War and related images and trademarks belong to their owners.

**Status:** foundation, header and every page section, including the footer, are built. Visual regression, cross-browser tests and Lighthouse budgets run in CI; [manual tests](docs/manual-tests.md) are still to be done. The [deployed page](https://gow-ragnarok-six.vercel.app) follows `main`.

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
- [Design reference](docs/design/README.md) (Portuguese)
- [Architecture decisions](docs/adr/)
- [AI mistake log](docs/ai-log.md)
- [Instructions for Claude Code](CLAUDE.md)

## Credits

Design: [Landing Page God of War](https://www.figma.com/community/file/1181985322874464822/landing-page-god-of-war) by [Matheus Vieira](https://www.figma.com/@matheusdias20) on Figma Community, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This project adapts the design; the planned changes are described in the [specification](SPEC.md).

## License

The source code is released under the [MIT License](LICENSE). That license does not cover the design, the images (including the design capture in `docs/design/`) or the God of War name and trademarks, which belong to their respective owners.
