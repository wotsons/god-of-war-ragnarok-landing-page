import { ExternalLinkMark } from "@/components/ui/ExternalLinkMark";
import { designCredit, disclaimer, repositoryLink } from "@/content/footer";

/** Every link here leads to another site. */
function FooterLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      className="whitespace-nowrap underline underline-offset-4 transition-colors hover:text-accent active:text-accent-active [&>svg]:ml-1"
    >
      {label}
      <ExternalLinkMark />
    </a>
  );
}

export function Footer() {
  const { file, author, license } = designCredit;

  return (
    <footer className="px-4 pt-section md:px-8">
      <div className="mx-auto flex max-w-content flex-col items-center gap-4 border-t border-text/15 py-12 text-center">
        <p className="max-w-2xl">{disclaimer}</p>
        {/* CC BY asks for changes to be indicated, hence "adaptado". */}
        <p className="max-w-2xl">
          Design adaptado de <FooterLink {...file} />, de{" "}
          <FooterLink {...author} />, sob licença <FooterLink {...license} />.
        </p>
        <p className="flex min-h-11 items-center">
          <FooterLink {...repositoryLink} />
        </p>
      </div>
    </footer>
  );
}
