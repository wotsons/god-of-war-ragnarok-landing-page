"use client";

import Image from "next/image";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import type { HeroProfile } from "@/content/heroes";

import { HeroCard } from "./HeroCard";

export const SLIDE_INTERVAL = 4000;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(notify: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION).matches;

const subscribeToNothing = () => () => {};

/**
 * Distance between two cards, length of one copy of the list, and how far from
 * the left edge a snapped card rests (more than zero when cards snap centred).
 */
function measure(scroller: HTMLElement, count: number) {
  const [first, second] = scroller.querySelectorAll("li");
  const step = first && second ? second.offsetLeft - first.offsetLeft : 0;
  const inset =
    first && getComputedStyle(first).scrollSnapAlign === "center"
      ? (scroller.clientWidth - first.offsetWidth) / 2
      : 0;
  return { step, set: step * count, inset };
}

/**
 * Endless slide on native scrolling and scroll snap. The list is repeated on
 * both sides, and whenever scrolling settles on a repeat it jumps, unseen, to
 * the same card of the middle copy.
 *
 * It advances by itself unless paused (WCAG 2.2.2), and waits while the pointer
 * or the focus is on it, while it is off screen and in a hidden tab. Under
 * reduced motion it starts paused.
 */
export function HeroCarousel({ heroes }: { heroes: readonly HeroProfile[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const scrollerId = useId();
  const count = heroes.length;
  // The repeats need JavaScript to be useful, so they are added on mount.
  const looping = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
  const reduced = useSyncExternalStore(
    subscribeToMotion,
    prefersReducedMotion,
    () => true,
  );
  // Until someone presses the button, the motion preference decides.
  const [choice, setPlaying] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!looping || !scroller) return;

    let index = 0;
    let timer: ReturnType<typeof setTimeout>;
    const place = () => {
      const { step, set, inset } = measure(scroller, count);
      scroller.scrollLeft = set + index * step - inset;
    };
    const settle = () => {
      const { step, set, inset } = measure(scroller, count);
      if (!step) return;

      // Position of the resting card within the whole list.
      let left = scroller.scrollLeft + inset;
      if (left < set - step / 2) left += set;
      else if (left >= 2 * set - step / 2) left -= set;
      if (Math.abs(left - inset - scroller.scrollLeft) >= 1) {
        scroller.scrollLeft = left - inset;
      }
      index = Math.round((left - set) / step);
    };
    const onScroll = () => {
      clearTimeout(timer);
      timer = setTimeout(settle, 150);
    };

    scroller.addEventListener("scroll", onScroll, { passive: true });
    // Also reports once on observe, which places the first card.
    const resize = new ResizeObserver(place);
    resize.observe(scroller);
    const visibility =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) =>
            setOnScreen(entry!.isIntersecting),
          )
        : null;
    visibility?.observe(scroller);

    return () => {
      clearTimeout(timer);
      scroller.removeEventListener("scroll", onScroll);
      resize.disconnect();
      visibility?.disconnect();
    };
  }, [looping, count]);

  /** Moves by one card; snapping settles the exact position. */
  const move = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    scroller.scrollBy({
      left: direction * measure(scroller, count).step,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    });
  };

  const running = playing && onScreen && !hovered && !focused;

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      if (!document.hidden) move(1);
    }, SLIDE_INTERVAL);
    return () => clearInterval(timer);
  });

  const copies = looping ? [0, 1, 2] : [1];
  const hold = {
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };

  return (
    <div className="flex flex-col gap-4">
      {/* A scrollable area must be reachable to scroll it with the keyboard. */}
      {/* eslint-disable jsx-a11y/no-noninteractive-tabindex */}
      <div
        {...hold}
        ref={scrollerRef}
        id={scrollerId}
        role="group"
        aria-label="Lista de heróis"
        tabIndex={0}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onPointerCancel={() => setHovered(false)}
        // Three design cards wide from 1280px. Headroom, so a hero that grows
        // under the pointer is not cut; the list only scrolls sideways.
        className="@container mx-auto -mt-12 w-full snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overflow-y-hidden pt-12 xl:max-w-[71rem]"
      >
        {/* As wide as its cards: the entrance observer watches this box. */}
        <ul data-reveal-group className="flex w-max min-w-full gap-4">
          {copies.flatMap((copy) =>
            heroes.map((hero) => (
              <HeroCard
                key={`${copy}-${hero.name}`}
                {...hero}
                clone={copy !== 1}
              />
            )),
          )}
        </ul>
      </div>
      {/* eslint-enable jsx-a11y/no-noninteractive-tabindex */}

      <div className="flex justify-center gap-4">
        <Control {...hold} controls={scrollerId} onClick={() => move(-1)}>
          <Arrow />
          <span className="sr-only">Herói anterior</span>
        </Control>
        {/* Does not hold the slide: pressing play must start it at once. */}
        <Control controls={scrollerId} onClick={() => setPlaying(!playing)}>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-6"
          >
            <path
              d={playing ? "M7 5h3v14H7zM14 5h3v14h-3z" : "M8 5v14l11-7z"}
            />
          </svg>
          <span className="sr-only">
            {playing ? "Pausar slide" : "Reproduzir slide"}
          </span>
        </Control>
        <Control {...hold} controls={scrollerId} onClick={() => move(1)}>
          <Arrow mirrored />
          <span className="sr-only">Próximo herói</span>
        </Control>
      </div>
    </div>
  );
}

type ControlProps = Omit<React.ComponentPropsWithoutRef<"button">, "type"> & {
  controls: string;
};

function Control({ controls, ...props }: ControlProps) {
  return (
    <button
      {...props}
      type="button"
      aria-controls={controls}
      className="inline-flex size-11 items-center justify-center rounded transition-colors hover:bg-surface active:bg-surface/60"
    />
  );
}

function Arrow({ mirrored }: { mirrored?: boolean }) {
  return (
    <Image
      src="/images/heroes-arrow.svg"
      alt=""
      width={30}
      height={30}
      className={mirrored ? "rotate-180" : undefined}
    />
  );
}
