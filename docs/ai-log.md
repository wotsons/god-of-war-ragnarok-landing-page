# AI mistake log

Mistakes made by AI during this project, how they were caught and how they were fixed.

| Date       | Mistake                                                                              | How it was caught            | Fix                                          |
| ---------- | ------------------------------------------------------------------------------------ | ---------------------------- | -------------------------------------------- |
| 2026-12-01 | Recommended a `claude plugin install` command without checking the CLI was available | `which claude` found nothing | Connected Figma through the app's connector  |
| 2026-12-01 | Added files after running the formatter and did not check them again                 | `format:check` on a clean copy | Formatted the files and re-ran every check |
| 2026-12-01 | Ran Prettier on `SPEC.md` bypassing the ignore file, which reformatted every table   | Reading the diff               | Restored the file and re-applied only the intended lines |
| 2026-12-01 | Left the header stretched above 1920px and made the content 1456px wide, not 1520px  | Screenshots at 1920 and 2560 | Added a page-width token, an inner content wrapper and a test |
| 2026-12-01 | Assumed white button text and darkened the blue; the design uses dark text           | Reading the hero frame       | Restored `#5092d2` with dark text and updated the spec   |
| 2026-12-01 | Reported that the design squashes the logo, judging only from a 1x export             | Reading the hero frame       | The design crops it in a 196 x 44 box; no code change    |
| 2026-12-01 | Added a CSS Module although the Tailwind loader rule turned it into global CSS       | Layout measurements          | Excluded `*.module.css` from the Turbopack rule          |
| 2026-12-01 | Stretched the exported artwork, already cut at the frame edge, to the node height    | Side-by-side with the Figma  | Used the file's own ratio and corrected the layout test  |
| 2026-12-01 | Let the title run over the artwork at 1280px, with 2.5:1 contrast                    | Pixel contrast measurement   | Scaled the title with the frame from 1280px up           |
| 2026-12-02 | Sampled the dimmed heroes card from the capture and specified it as the card colour  | Reading the heroes frame     | Used the surface colour under a 50% veil; token removed  |
| 2026-12-02 | Shared dialog let a late `close` event shut a picture reopened right after closing   | Intermittent browser test    | Ignore the event while the dialog is open; added a test  |
| 2026-12-02 | Dimmed the thumbnails with opacity, letting the boat art behind show through them    | Screenshot at 1920           | Opaque background on the button, covered by a test       |
| 2026-12-02 | Centred the weapon pictures on phones, exposing the straight edge where the file is cut | Screenshot at 390       | Kept them against the right edge, covered by a test      |
| 2026-12-03 | Put the external link icon in running text, where it fell onto a line of its own      | Screenshots of the footer    | Made the icon inline, covered by a layout test           |
| 2026-12-03 | Weapons layout tests read boxes right after resizing and failed now and then         | Repeated test runs           | Wrapped the measurements in retrying assertions          |
| 2026-12-03 | Hover zoom cut the head of a hero and the blade of the axe at the card edge         | Frames captured while hovering | Headroom above the cards; smaller zoom on the weapons  |
| 2026-12-03 | Used `clip-path` to cut the hero artwork, which still left the list able to scroll | The user, hovering the last card | Clipping wrapper with `overflow-clip`, covered by a test |
| 2026-12-03 | The endless slide left every hero invisible: the observed list box did not cover them | Browser test of the entrances | List as wide as its cards; card widths from the container |
| 2026-12-03 | Left the hero as `overflow: hidden`, so the bleeding artwork still let it scroll sideways | First visual baselines       | `overflow: clip`, covered by a test          |
| 2026-12-03 | Shift+Tab skipped the video player in Firefox: only Chromium had been tested         | Cross-browser run            | Focus passes through the trailing guard      |
| 2026-12-03 | Trusted the default screenshot tolerance, which let a changed brand color pass       | Breaking a color on purpose  | Threshold 0.02 in the container              |
| 2026-12-03 | Added a Lighthouse script that left a folder in the project under WSL, breaking the next build | A build right after a run   | Script removes the folder on exit            |
