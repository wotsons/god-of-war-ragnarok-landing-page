import Image from "next/image";
import type { CSSProperties } from "react";

import { Button } from "@/components/ui/Button";
import { type Weapon, WEAPON_CARD } from "@/content/weapons";

const percent = (designPixels: number) =>
  `${(designPixels / WEAPON_CARD.width) * 100}%`;

/**
 * Picture above the text on phones, beside it from 768px, and anchored to the
 * bottom right corner as in the design from 1280px. The text comes first in
 * the source, which is the reading order.
 */
export function WeaponCard({
  title,
  description,
  image,
  textEnd,
  href,
  linkContext,
}: Weapon) {
  return (
    <li
      data-reveal
      className="group relative flex flex-col-reverse overflow-clip rounded-card bg-surface md:flex-row md:items-end xl:aspect-[752/520]"
      style={
        {
          "--art-width": percent(image.width),
          "--text-width": percent(textEnd),
        } as CSSProperties
      }
    >
      {/* A light that comes up behind the weapon. */}
      <div className="pointer-events-none absolute inset-0 bg-radial-[at_80%_40%] from-accent/30 to-transparent to-60% opacity-0 transition-opacity duration-(--duration-hover) group-focus-within:opacity-100 group-hover:opacity-100" />
      <div className="relative z-10 flex flex-col items-start gap-8 p-6 md:flex-1 md:self-center md:p-8 xl:w-(--text-width) xl:flex-none xl:justify-end xl:gap-10 xl:self-end xl:py-[8.5%] xl:pr-0 xl:pl-[5.2%]">
        <div className="flex flex-col gap-4">
          <h3 className="font-heading text-h3 font-bold">{title}</h3>
          <p className="text-body-m">{description}</p>
        </div>
        <Button href={href}>
          <span>
            Saiba mais<span className="sr-only"> {linkContext}</span>
          </span>
        </Button>
      </div>
      <Image
        {...image}
        alt={image.alt}
        sizes="(min-width: 120rem) 337px, (min-width: 80rem) 22vw, (min-width: 48rem) 300px, 55vw"
        // The file is cut where the card ends, so it stays against the right
        // edge. On phones its cut-off bottom also fades into the card.
        className="relative ml-auto h-auto w-[55%] origin-bottom-right pt-4 transition duration-(--duration-hover) ease-cinematic motion-safe:group-focus-within:scale-104 motion-safe:group-focus-within:brightness-115 motion-safe:group-hover:scale-104 motion-safe:group-hover:brightness-115 max-md:mask-b-from-75% md:ml-0 md:w-2/5 md:pt-6 xl:absolute xl:right-0 xl:bottom-0 xl:w-(--art-width) xl:pt-0"
      />
    </li>
  );
}
