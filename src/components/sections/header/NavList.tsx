import {
  ExternalLinkMark,
  isExternalHref,
} from "@/components/ui/ExternalLinkMark";
import { navLinks } from "@/content/navigation";

type NavListProps = {
  className: string;
  onSelect?: () => void;
};

export function NavList({ className, onSelect }: NavListProps) {
  return (
    <ul className={className}>
      {navLinks.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            onClick={onSelect}
            className="inline-flex min-h-11 items-center gap-2 font-heading text-button font-bold transition-colors hover:text-accent active:text-accent-active"
          >
            {label}
            {isExternalHref(href) && <ExternalLinkMark />}
          </a>
        </li>
      ))}
    </ul>
  );
}
