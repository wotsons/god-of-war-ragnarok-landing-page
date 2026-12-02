export const heroesTitle = "Os maiores heróis dos Nove Reinos";

/** Size of a card in the design; image positions are relative to it. */
export const HERO_CARD = { width: 368, height: 560 };

export type HeroProfile = {
  name: string;
  image: { src: string; width: number; height: number };
  /** Top-left corner of the file inside the card, in design pixels. */
  position: { x: number; y: number };
};

// Positions come from docs/design/heroes.md.
export const heroes: readonly HeroProfile[] = [
  {
    name: "Kratos",
    image: { src: "/images/kratos.png", width: 584, height: 789 },
    position: { x: -79, y: 35 },
  },
  {
    name: "Atreus",
    image: { src: "/images/atreus.png", width: 452, height: 650 },
    position: { x: -23, y: 55 },
  },
  {
    name: "Freya",
    image: { src: "/images/freya.png", width: 430, height: 843 },
    position: { x: -14, y: 41 },
  },
  {
    name: "Angrboda",
    image: { src: "/images/angrboda.png", width: 368, height: 493 },
    position: { x: 0, y: 67 },
  },
];
