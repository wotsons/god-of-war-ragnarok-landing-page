export const weaponsTitle = "Armas Lendárias";

const COMBAT_GUIDE_URL =
  "https://www.playstation.com/pt-br/games/god-of-war-ragnarok/god-of-war-combat-refresher-course/";

/** Size of a card in the design; the fractions below are relative to it. */
export const WEAPON_CARD = { width: 752 };

export type Weapon = {
  title: string;
  description: string;
  /** The file holds only the part of the picture visible inside the card. */
  image: { src: string; alt: string; width: number; height: number };
  /** Where the text block ends in the desktop card, in design pixels. */
  textEnd: number;
  href: string;
  /** Completes the accessible name of the "Saiba mais" button. */
  linkContext: string;
};

// Measures come from docs/design/weapons.md.
export const weapons: readonly Weapon[] = [
  {
    title: "Poder Rúnico Refinado",
    description:
      "Novas habilidades permitem que Kratos use seu machado de maneiras inéditas",
    image: {
      src: "/images/weapon-axe.png",
      alt: "Machado de Kratos, com lâmina gravada e cabo de madeira",
      width: 296,
      height: 497,
    },
    textEnd: 456,
    href: COMBAT_GUIDE_URL,
    linkContext: "sobre o machado",
  },
  {
    title: "Mais do que um garoto com um arco",
    description:
      "Atreus aprimorou suas habilidades de arquearia para desferir novos ataques",
    image: {
      src: "/images/weapon-bow.png",
      alt: "Arco e flechas de Atreus",
      width: 337,
      height: 475,
    },
    textEnd: 447,
    href: COMBAT_GUIDE_URL,
    linkContext: "sobre o arco",
  },
];
