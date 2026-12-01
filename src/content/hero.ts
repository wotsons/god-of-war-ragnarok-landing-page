import type { NavLink } from "./navigation";

// Copy corrected as listed in SPEC.md section 6.7.
export const heroTitle = "Um mundo mais sombrio e primitivo";

export const heroDescription =
  "Do mármore e colunas ornadas do Olimpo para as florestas, este é um reino novo, com suas próprias espécies de criaturas, monstros e deuses";

// The target section arrives with the heroes.
export const learnMoreLink: NavLink = { label: "Saiba mais", href: "#herois" };

export const heroImages = {
  background: "/images/hero-background.png",
  art: { src: "/images/hero-art.png", width: 2300, height: 1488 },
  artMobile: {
    src: "/images/hero-art-mobile.png",
    width: 1170,
    height: 1075,
  },
};

/** Official reveal trailer, published by the PlayStation Brasil channel. */
export const trailer = {
  videoId: "x6oF3Jxu7X0",
  title: "Trailer de revelação de God of War Ragnarök",
  thumbnail: {
    src: "/images/hero-video-thumbnail.png",
    width: 992,
    height: 558,
  },
};
