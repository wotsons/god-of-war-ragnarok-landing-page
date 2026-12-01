import type { ComponentPropsWithoutRef } from "react";

const ICONS = {
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M19 5 5 19",
};

type IconButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  icon: keyof typeof ICONS;
  /** Accessible name; the button shows only the icon. */
  label: string;
};

export function IconButton({
  icon,
  label,
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type="button"
      className={[
        "inline-flex size-11 items-center justify-center rounded transition-colors hover:text-accent active:text-accent-active",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="size-6"
      >
        <path d={ICONS[icon]} />
      </svg>
      <span className="sr-only">{label}</span>
    </button>
  );
}
