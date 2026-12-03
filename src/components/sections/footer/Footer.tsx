import Image from "next/image";

import { Button } from "@/components/ui/Button";
import {
  ExternalLinkMark,
  isExternalHref,
} from "@/components/ui/ExternalLinkMark";
import {
  designCredit,
  disclaimer,
  footerNav,
  repositoryLink,
} from "@/content/footer";
import { buyLink, MAIN_CONTENT_ID } from "@/content/navigation";

type FooterLinkProps = { label: string; href: string; className?: string };

function FooterLink({ label, href, className }: FooterLinkProps) {
  return (
    <a
      href={href}
      className={[
        "whitespace-nowrap underline-offset-4 transition-colors hover:text-accent active:text-accent-active [&>svg]:ml-1",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
      {isExternalHref(href) && <ExternalLinkMark />}
    </a>
  );
}

export function Footer() {
  const { file, author, license } = designCredit;

  return (
    <footer className="mt-section bg-linear-to-b from-bg to-surface px-4 pb-8 md:px-8">
      <div className="mx-auto flex max-w-content flex-col gap-12">
        {/* The header's ornament, closing the page as it opens it. */}
        <Image
          src="/images/header-ornament.svg"
          alt=""
          width={520}
          height={33}
          className="mx-auto h-auto w-full max-w-130"
        />

        <div
          data-reveal-group
          className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-[2fr_1fr_1fr] md:gap-x-8"
        >
          <div
            data-reveal
            className="col-span-2 flex flex-col items-start gap-6 md:col-span-1"
          >
            <Image
              src="/images/logo.png"
              alt="God of War Ragnarök"
              width={940}
              height={254}
              sizes="196px"
              className="h-auto w-49"
            />
            <p className="max-w-sm text-text/75">{disclaimer}</p>
            <Button href={buyLink.href}>{buyLink.label}</Button>
          </div>

          {footerNav.map(({ title, links }) => (
            <nav key={title} aria-label={title} data-reveal>
              <p
                aria-hidden="true"
                className="mb-3 font-heading text-button font-bold tracking-widest text-accent uppercase"
              >
                {title}
              </p>
              <ul>
                {links.map((link) => (
                  <li key={link.href}>
                    <FooterLink
                      {...link}
                      className="inline-flex min-h-11 items-center link-grow"
                    />
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-text/15 pt-6 text-text/75 xl:flex-row xl:items-center xl:justify-between">
          {/* CC BY asks for changes to be indicated, hence "adaptado". */}
          <p>
            Design adaptado de <FooterLink {...file} className="underline" />,
            de <FooterLink {...author} className="underline" />, sob licença{" "}
            <FooterLink {...license} className="underline" />.
          </p>
          <div className="flex flex-wrap items-center gap-x-8">
            <FooterLink
              {...repositoryLink}
              className="inline-flex min-h-11 items-center underline"
            />
            <FooterLink
              label="Voltar ao topo"
              href={`#${MAIN_CONTENT_ID}`}
              className="inline-flex min-h-11 items-center underline"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
