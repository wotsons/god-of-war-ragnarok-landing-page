# Measured results

Snapshot of `main` at `37ce522`, taken from the
[CI run of 2026-12-03](https://github.com/wotsons/god-of-war-ragnarok-landing-page/actions/runs/47203204830).
The numbers are not updated automatically.

## Lighthouse 13.6.0, mobile

Median of three runs against a production build served on the CI runner, not the deployed site.

| Metric                   | Result    | Budget          | Throttling |
| ------------------------ | --------- | --------------- | ---------- |
| Performance              | 92        | 90 or more      | Simulated  |
| Accessibility            | 100       | 95 or more      | Simulated  |
| Best practices           | 100       | 95 or more      | Simulated  |
| SEO                      | 100       | 95 or more      | Simulated  |
| Largest Contentful Paint | 1.77 s    | 2.5 s           | Applied    |
| Cumulative Layout Shift  | 0         | 0.1             | Simulated  |
| Total Blocking Time      | 64 ms     | 200 ms          | Simulated  |
| JavaScript transferred   | 148 KiB   | 170 KiB         | Simulated  |
| Total transferred        | 435 KiB   | none            | Simulated  |

## Reading the numbers

- **The simulated LCP of the same run was 3.36 s, above the target.** The budget is asserted with
  applied throttling instead; [ADR 3](adr/0003-lcp.md) explains why. Tools that simulate, such as
  PageSpeed Insights lab results, are expected to report a higher LCP.
- The applied run scored 98 in performance, with 148 ms of blocking time.
- One of the three simulated runs measured 1,142 ms of blocking time; the other two, about 63 ms.
- INP needs field data and has not been measured.

## Tests in the same run

| Suite                                     | Result                  |
| ----------------------------------------- | ----------------------- |
| Unit (Vitest)                             | 41 passed               |
| Browser and axe (Chromium, Firefox, WebKit) | 311 passed, 69 skipped |
| Visual regression                         | 24 passed               |

Skipped tests are the ones that do not apply to a viewport or browser.
