import Image from "next/image";

import { HERO_CARD, type HeroProfile } from "@/content/heroes";

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

/**
 * Where hovering exists, cards rest dimmed and light up under the pointer.
 * Touch screens show them lit, since they could never reveal them.
 */
type HeroCardProps = HeroProfile & {
  /** A repeat that only exists to make the slide endless. */
  clone?: boolean;
};

export function HeroCard({ name, image, position, clone }: HeroCardProps) {
  return (
    <li
      data-reveal
      aria-hidden={clone || undefined}
      className="group relative aspect-[368/560] w-[75cqw] shrink-0 snap-center md:w-[min(23rem,40cqw)] md:snap-start xl:w-[calc((100cqw-2rem)/3)]"
    >
      {/* The backdrop covers the lower 420 of the card's 560 pixels. */}
      <div className="absolute inset-x-0 bottom-0 h-3/4 border border-transparent bg-surface transition duration-(--duration-hover) group-hover:border-accent group-hover:shadow-[inset_0_-6rem_6rem_-3rem_var(--color-accent)]" />
      {/*
       * Cuts the artwork at the card, with 3rem of headroom to grow into. Unlike
       * `clip-path`, `overflow-clip` keeps the cut part from scrolling the list.
       */}
      <div className="absolute inset-x-0 -top-12 bottom-0 overflow-clip">
        {/* The card's own box again, which the positions are relative to. */}
        <div className="absolute inset-x-0 top-12 bottom-0">
          <Image
            {...image}
            alt=""
            sizes={`${image.width}px`}
            className="absolute h-auto max-w-none origin-bottom transition duration-(--duration-hover) ease-cinematic motion-safe:group-hover:scale-108 motion-safe:group-hover:drop-shadow-[0_0_1.5rem_var(--color-accent)]"
            style={{
              left: percent(position.x, HERO_CARD.width),
              top: percent(position.y, HERO_CARD.height),
              width: percent(image.width, HERO_CARD.width),
            }}
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-bg/50 opacity-0 transition-opacity [@media(hover:hover)]:not-group-hover:opacity-100" />
      {/* Keeps the name readable over bright details of the artwork. */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-bg/80 via-bg/60 to-transparent" />
      <h3 className="absolute inset-x-0 bottom-[7.14%] text-center font-heading text-h3 font-bold transition-[letter-spacing] duration-(--duration-hover) ease-cinematic motion-safe:group-hover:tracking-widest">
        {name}
      </h3>
    </li>
  );
}
