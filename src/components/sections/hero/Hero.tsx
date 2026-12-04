import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";

import { Button } from "@/components/ui/Button";
import {
  heroDescription,
  heroImages,
  heroTitle,
  learnMoreLink,
} from "@/content/hero";
import { buyLink } from "@/content/navigation";

import styles from "./Hero.module.css";
import { HeroAtmosphere } from "./HeroAtmosphere";
import { VideoTrailer } from "./VideoTrailer";

/** Tailwind's `md` breakpoint, where the full artwork replaces the crop. */
const WIDE = "(min-width: 48rem)";
const NARROW = "(max-width: 47.99rem)";

export function Hero() {
  const wide = artProps(
    heroImages.art,
    "(min-width: 120rem) 1150px, (min-width: 80rem) 60vw, 66vw",
  );
  const narrow = artProps(heroImages.artMobile, "100vw");

  // Each viewport preloads only the artwork file it will show.
  for (const [props, media] of [
    [wide, WIDE],
    [narrow, NARROW],
  ] as const) {
    preload(props.src, {
      as: "image",
      imageSrcSet: props.srcSet,
      imageSizes: props.sizes,
      fetchPriority: "high",
      media,
    });
  }

  return (
    <section aria-labelledby="hero-title" className={styles.section}>
      {/* Largest paint from `md` up, the artwork below: both are preloaded. */}
      <Image
        src={heroImages.background}
        alt=""
        fill
        sizes="100vw"
        preload
        className={`${styles.backdrop} object-cover`}
      />

      <div className={styles.canvas}>
        <picture className={styles.art}>
          <source media={WIDE} srcSet={wide.srcSet} sizes={wide.sizes} />
          <img {...narrow} alt="" />
        </picture>

        <div className={styles.content}>
          <div className={styles.text}>
            <h1
              id="hero-title"
              className={`${styles.title} font-heading text-h1 font-bold`}
            >
              {heroTitle}
            </h1>
            <p className={`${styles.description} text-body-m`}>
              {heroDescription}
            </p>
            <div className={`${styles.actions} mt-2 flex flex-wrap gap-4`}>
              <Button href={buyLink.href}>{buyLink.label}</Button>
              <Button href={learnMoreLink.href} variant="outline">
                {learnMoreLink.label}
              </Button>
            </div>
          </div>

          <VideoTrailer className={styles.video} />
        </div>
      </div>

      <HeroAtmosphere />
    </section>
  );
}

function artProps(image: (typeof heroImages)["art"], sizes: string) {
  return getImageProps({
    ...image,
    alt: "",
    sizes,
    loading: "eager",
    fetchPriority: "high",
  }).props;
}
