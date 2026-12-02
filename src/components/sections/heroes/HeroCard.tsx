import Image from "next/image";

import { HERO_CARD, type HeroProfile } from "@/content/heroes";

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

/**
 * Where hovering exists, cards rest dimmed and light up under the pointer.
 * Touch screens show them lit, since they could never reveal them.
 */
export function HeroCard({ name, image, position }: HeroProfile) {
  return (
    <li className="group relative aspect-[368/560] w-3/4 shrink-0 snap-start overflow-hidden md:w-[min(23rem,40%)] xl:w-auto">
      {/* The backdrop covers the lower 420 of the card's 560 pixels. */}
      <div className="absolute inset-x-0 bottom-0 h-3/4 border border-transparent bg-surface transition-colors group-hover:border-accent" />
      <Image
        {...image}
        alt=""
        sizes={`${image.width}px`}
        className="absolute h-auto max-w-none"
        style={{
          left: percent(position.x, HERO_CARD.width),
          top: percent(position.y, HERO_CARD.height),
          width: percent(image.width, HERO_CARD.width),
        }}
      />
      <div className="absolute inset-0 bg-bg/50 opacity-0 transition-opacity [@media(hover:hover)]:not-group-hover:opacity-100" />
      {/* Keeps the name readable over bright details of the artwork. */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-bg/80 via-bg/60 to-transparent" />
      <h3 className="absolute inset-x-0 bottom-[7.14%] text-center font-heading text-h3 font-bold">
        {name}
      </h3>
    </li>
  );
}
