"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";

type Edges = { overflow: boolean; atStart: boolean; atEnd: boolean };

/**
 * Horizontal list on native scrolling and scroll snap. The arrows, and the
 * keyboard focus on the scroller, only exist while something is off screen.
 */
export function HeroCarousel({ children }: { children: ReactNode }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const scrollerId = useId();
  const [{ overflow, atStart, atEnd }, setEdges] = useState<Edges>({
    overflow: false,
    atStart: true,
    atEnd: false,
  });

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const measure = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      setEdges({
        overflow: max > 1,
        atStart: scroller.scrollLeft <= 1,
        atEnd: scroller.scrollLeft >= max - 1,
      });
    };

    scroller.addEventListener("scroll", measure, { passive: true });
    // Also reports once on observe, which gives the initial state.
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);

    return () => {
      scroller.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, []);

  /** Moves by one card; snapping settles the exact position. */
  const move = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    const card = scroller?.querySelector("li");
    if (!scroller || !card) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    scroller.scrollBy({
      left: direction * card.offsetWidth,
      behavior: reduced.matches ? "instant" : "smooth",
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* A scrollable area must be reachable to scroll it with the keyboard. */}
      {/* eslint-disable jsx-a11y/no-noninteractive-tabindex */}
      <div
        ref={scrollerRef}
        id={scrollerId}
        role="group"
        aria-label="Lista de heróis"
        tabIndex={overflow ? 0 : undefined}
        // Headroom, so a hero that grows under the pointer is not cut. The list
        // only scrolls sideways: cards waiting to enter must not add a scroll.
        className="-mt-12 snap-x snap-mandatory overflow-x-auto overflow-y-hidden pt-12"
      >
        <ul data-reveal-group className="flex gap-4 xl:grid xl:grid-cols-4">
          {children}
        </ul>
      </div>
      {/* eslint-enable jsx-a11y/no-noninteractive-tabindex */}

      {overflow && (
        <div className="flex justify-center gap-4">
          <Arrow
            label="Herói anterior"
            controls={scrollerId}
            disabled={atStart}
            onClick={() => move(-1)}
          />
          <Arrow
            label="Próximo herói"
            controls={scrollerId}
            disabled={atEnd}
            onClick={() => move(1)}
            mirrored
          />
        </div>
      )}
    </div>
  );
}

type ArrowProps = {
  label: string;
  controls: string;
  disabled: boolean;
  onClick: () => void;
  mirrored?: boolean;
};

function Arrow({ label, controls, disabled, onClick, mirrored }: ArrowProps) {
  return (
    <button
      type="button"
      aria-controls={controls}
      // `aria-disabled` keeps the focus here when the end is reached.
      aria-disabled={disabled}
      onClick={disabled ? undefined : onClick}
      className="inline-flex size-11 items-center justify-center rounded transition-[opacity,background-color] not-aria-disabled:hover:bg-surface not-aria-disabled:active:bg-surface/60 aria-disabled:cursor-not-allowed aria-disabled:opacity-40"
    >
      <Image
        src="/images/heroes-arrow.svg"
        alt=""
        width={30}
        height={30}
        className={mirrored ? "rotate-180" : undefined}
      />
      <span className="sr-only">{label}</span>
    </button>
  );
}
