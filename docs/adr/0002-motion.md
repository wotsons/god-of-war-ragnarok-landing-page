# ADR 2: Motion in CSS, without an animation library

- Date: 2026-12-03
- Status: accepted

## Context

The owner asked for cinematic entrances and interactions. The page is static, mostly Server Components,
with a JavaScript budget of 170 KiB compressed (143.8 KiB measured before this change).

## Options

| Option                      | For                                                      | Against                                                   |
| --------------------------- | -------------------------------------------------------- | --------------------------------------------------------- |
| CSS and one small observer  | No dependency; compositor friendly; sections stay server | Complex choreography takes more work; no spring physics   |
| Motion (React)              | Comfortable API; exit animations are easy                | More client JavaScript; sections become Client Components |
| GSAP with ScrollTrigger     | Most capable for scroll storytelling                     | Largest cost; different licence                           |

## Decision

CSS transitions and keyframes. A single Client Component, `ui/RevealObserver`, watches elements marked
with `data-reveal`; items of a `data-reveal-group` enter together. It renders nothing and only hides what
is still below the window, so the page works without JavaScript.

## Consequences

- Entrances play once; there is no exit animation for them.
- The menu and the media dialogs transition with `@starting-style` and `transition-behavior: allow-discrete`.
  In the Firefox and WebKit builds of the tests they close at once; that is accepted as an enhancement.
- Scroll linked effects will rely on CSS scroll timelines and stay still where unsupported.
- If the result is not convincing, revisit this record with the measured cost of a library.
- The hero atmosphere (snow, fog, parallax) is CSS too. It animates `translate` only, and parallax uses
  a scroll timeline where supported.
- The snow and fog have no pause control, by the owner's choice. This fails WCAG 2.2.2 (Pause, Stop,
  Hide, level A) for people who do not set reduced motion; axe does not detect it.
