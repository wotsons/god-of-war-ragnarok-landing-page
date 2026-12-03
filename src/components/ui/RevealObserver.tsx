"use client";

import { useEffect } from "react";

const ITEM = "[data-reveal]";
const GROUP = "[data-reveal-group]";
const STATE = "data-reveal-state";

/**
 * Plays the entrance of `[data-reveal]` elements the first time they scroll
 * into view; `[data-reveal-group]` makes its items enter together. Sections
 * stay Server Components and only mark their markup.
 *
 * Nothing is hidden until this runs, and only what is still below the window,
 * so without JavaScript or with reduced motion the page is simply there.
 */
export function RevealObserver() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = new Set<Element>();
    for (const item of document.querySelectorAll(ITEM)) {
      targets.add(item.closest(GROUP) ?? item);
    }

    const show = (target: Element) => {
      target.setAttribute(STATE, "shown");
      observer.unobserve(target);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) show(entry.target);
        }
      },
      // A little after the top edge of the element clears the bottom.
      { rootMargin: "0px 0px -10% 0px" },
    );

    for (const target of targets) {
      if (target.getBoundingClientRect().top < window.innerHeight) continue;
      target.setAttribute(STATE, "hidden");
      observer.observe(target);
    }

    // Keyboard focus must never land on something invisible.
    const onFocus = (event: FocusEvent) => {
      const hidden = (event.target as Element).closest(`[${STATE}="hidden"]`);
      if (hidden) show(hidden);
    };
    document.addEventListener("focusin", onFocus);

    return () => {
      observer.disconnect();
      document.removeEventListener("focusin", onFocus);
      for (const target of targets) target.removeAttribute(STATE);
    };
  }, []);

  return null;
}
