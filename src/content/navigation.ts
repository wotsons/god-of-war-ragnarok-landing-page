export type NavLink = {
  label: string;
  href: string;
};

export const MAIN_CONTENT_ID = "conteudo";

export const HEROES_ID = "herois";

export const REALM_ID = "reino-nordico";

export const WEAPONS_ID = "armas";

export const navLinks: readonly NavLink[] = [
  { label: "Vídeos e Telas", href: `#${REALM_ID}` },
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
