---
paths:
  - "src/**/*.test.{ts,tsx}"
  - "tests/**"
---

# Tests

- Unit tests sit next to the component; jsdom has no layout, so focus, `Esc` and
  scrolling are tested in `tests/e2e/`.
- Query by role and accessible name.
- Wrap layout measurements in retrying assertions (`expect.poll`, `toPass`).
- Never depend on YouTube: stub the player.
- A site bug found by another browser is fixed in the site, not in the test. A skip states why.
- Screenshots are recorded only with `pnpm test:visual:update`; look at the images before committing.
