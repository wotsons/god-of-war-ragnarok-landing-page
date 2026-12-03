---
paths:
  - "src/**/*.{ts,tsx,css}"
---

# Components

- Server Components by default; add `"use client"` only where `CLAUDE.md` lists it.
- Copy and image data live in `src/content/`; site copy is Brazilian Portuguese.
- Colors, spacing, type and motion come from `src/styles/tokens.css`. No magic values.
- Reuse `src/components/ui/` (`Button`, `Dialog`, `SectionTitle`) before writing a new one.
- Each section is a region named by its heading; decorative images get `alt=""`.
- Motion respects `prefers-reduced-motion`.
