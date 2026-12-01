import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { buyLink, MAIN_CONTENT_ID } from "@/content/navigation";

import { MobileMenu } from "./MobileMenu";
import { NavList } from "./NavList";

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-page items-center justify-between gap-4 p-4 md:px-8 xl:px-header-gutter xl:py-10">
      <a
        href={`#${MAIN_CONTENT_ID}`}
        className="sr-only z-10 rounded bg-surface font-heading text-button font-bold focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:px-4 focus:py-3"
      >
        Pular para o conteúdo
      </a>

      <Link href="/" className="shrink-0">
        <Image
          src="/images/logo.png"
          alt="God of War Ragnarök, início"
          width={940}
          height={254}
          sizes="(min-width: 80rem) 196px, 160px"
          loading="eager"
          className="h-auto w-40 xl:w-49"
        />
      </Link>

      <Image
        src="/images/header-ornament.svg"
        alt=""
        width={520}
        height={33}
        className="hidden h-auto max-w-130 min-w-0 flex-1 xl:block"
      />

      <div className="hidden shrink-0 items-center gap-12 xl:flex">
        <nav aria-label="Principal">
          <NavList className="flex items-center gap-12" />
        </nav>
        <Button href={buyLink.href}>{buyLink.label}</Button>
      </div>

      <MobileMenu />
    </header>
  );
}
