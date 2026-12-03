import {
  HEROES_ID,
  navLinks,
  REALM_ID,
  WEAPONS_ID,
} from "@/content/navigation";

export const footerNav = [
  {
    title: "Explorar",
    links: [
      { label: "Heróis", href: `#${HEROES_ID}` },
      { label: "Reino Nórdico", href: `#${REALM_ID}` },
      { label: "Armas", href: `#${WEAPONS_ID}` },
    ],
  },
  {
    title: "Oficial",
    // The header's links that leave the site.
    links: navLinks.filter((link) => !link.href.startsWith("#")),
  },
];

export const disclaimer =
  "Projeto de fã, sem fins comerciais e sem vínculo com a Sony. Marcas e imagens pertencem aos seus donos.";

export const designCredit = {
  file: {
    label: "Landing Page God of War",
    href: "https://www.figma.com/community/file/1181985322874464822/landing-page-god-of-war",
  },
  author: {
    label: "Matheus Vieira",
    href: "https://www.figma.com/@matheusdias20",
  },
  license: {
    label: "CC BY 4.0",
    href: "https://creativecommons.org/licenses/by/4.0/deed.pt-br",
  },
};

export const repositoryLink = {
  label: "Código no GitHub",
  href: "https://github.com/wotsons/god-of-war-ragnarok-landing-page",
};
