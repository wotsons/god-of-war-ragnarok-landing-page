export type NavLink = {
  label: string;
  href: string;
};

export const MAIN_CONTENT_ID = "conteudo";

export const HEROES_ID = "herois";

export const navLinks: readonly NavLink[] = [
  // The target section arrives in phase 2.
  { label: "Vídeos e Telas", href: "#reino-nordico" },
  {
    label: "Bastidores",
    href: "https://blog.br.playstation.com/2022/10/18/apresentando-a-serie-os-bastidores-de-god-of-war-ragnarok/",
  },
  {
    label: "Comunidade",
    href: "https://www.playstation.com/pt-br/god-of-war/community/",
  },
];

export const buyLink: NavLink = {
  label: "Compre Agora",
  href: "https://www.playstation.com/pt-br/games/god-of-war-ragnarok/",
};
