---
name: implementar-secao
description: Implement or rework a page section of this project, from the spec to a verified pull request.
---

# Implement a section

1. **Context:** read the section's part of `SPEC.md`, including its acceptance criteria.
2. **Design:** use `docs/design/`. Figma reads are scarce: ask before a new one and save the response there.
3. **Plan:** present it and wait for approval.
4. **Code:** follow `.claude/rules/`. Cover each acceptance criterion with a test.
5. **Verify:** `pnpm check`, `pnpm test:browsers`, `pnpm test:visual`; look at the page in a browser at 390, 768, 1280 and 1920px.
6. **Review:** offer the `revisor-a11y` and `revisor-visual` agents.
7. **Record:** add AI mistakes to `docs/ai-log.md`.
8. **Pull request:** only when asked.
