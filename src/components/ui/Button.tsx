import type { ComponentPropsWithoutRef } from "react";

import { ExternalLinkMark, isExternalHref } from "./ExternalLinkMark";

const BASE =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-button px-8 py-3 text-center font-heading text-button font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50";

const VARIANTS = {
  primary:
    "bg-action text-bg not-disabled:hover:bg-action-hover not-disabled:active:bg-action-active",
  outline:
    "border border-text/50 not-disabled:hover:bg-text/10 not-disabled:active:bg-text/5",
};

type SharedProps = { variant?: keyof typeof VARIANTS };

type LinkButtonProps = SharedProps &
  ComponentPropsWithoutRef<"a"> & { href: string };

type NativeButtonProps = SharedProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

/** Renders a link when `href` is given and a button otherwise. */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant = "primary", className, children, ...rest } = props;

    return (
      <a {...rest} className={classes(variant, className)}>
        {children}
        {isExternalHref(rest.href) && <ExternalLinkMark />}
      </a>
    );
  }

  const { variant = "primary", className, type = "button", ...rest } = props;

  return (
    <button {...rest} type={type} className={classes(variant, className)} />
  );
}

function classes(variant: keyof typeof VARIANTS, className?: string): string {
  return [BASE, VARIANTS[variant], className].filter(Boolean).join(" ");
}
