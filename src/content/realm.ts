export const realmTitle = "Lute no Reino Nórdico";

export const realmParagraphs: readonly string[] = [
  "Com a vingança contra os deuses do Olimpo em um passado distante, Kratos agora vive como um mortal no reino dos deuses e monstros nórdicos.",
  "É nesse mundo duro e implacável que ele deve lutar para sobreviver... e ensinar seu filho a fazer o mesmo.",
];

export const realmArt = {
  src: "/images/realm-boat.png",
  alt: "Kratos e Atreus de pé em um barco nórdico, cercados por névoa",
  width: 1576,
  height: 886,
};

export type RealmShot = {
  src: string;
  /** Describes the picture: alt text when enlarged, and name of its button. */
  description: string;
};

export const REALM_SHOT_SIZE = { width: 1472, height: 828 };

export const realmShots: readonly RealmShot[] = [
  {
    src: "/images/realm-shot-serpent.png",
    description: "Kratos e Atreus diante da Serpente do Mundo",
  },
  {
    src: "/images/realm-shot-battle.png",
    description: "Kratos enfrenta inimigos em uma encosta nevada",
  },
  {
    src: "/images/realm-shot-atreus.png",
    description: "Atreus e Kratos conversam nas montanhas nevadas",
  },
];
