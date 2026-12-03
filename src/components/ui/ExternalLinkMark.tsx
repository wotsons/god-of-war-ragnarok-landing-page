export function isExternalHref(href: string): boolean {
  return /^https?:\/\//.test(href);
}

/** Identifies a link to another site, both visually and to screen readers. */
export function ExternalLinkMark() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        // An SVG is a block by default, which would break a link inside a sentence.
        className="inline-block size-3 shrink-0"
      >
        <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" />
      </svg>
      <span className="sr-only"> (site externo)</span>
    </>
  );
}
