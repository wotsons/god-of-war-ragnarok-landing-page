import type { ComponentPropsWithoutRef } from "react";

/** Second-level heading that opens a page section. */
export function SectionTitle({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2
      {...props}
      data-reveal="title"
      className={["font-heading text-h2 font-bold", className]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </h2>
  );
}
