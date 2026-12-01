"use client";

import { useEffect, useId, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { buyLink } from "@/content/navigation";

import { NavList } from "./NavList";

/** Matches Tailwind's `xl` breakpoint, where the inline navigation appears. */
const DESKTOP_QUERY = "(min-width: 80rem)";

const ICON_BUTTON =
  "inline-flex size-11 items-center justify-center rounded transition-colors hover:text-accent active:text-accent-active";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        className={ICON_BUTTON}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      >
        <Icon path="M3 6h18M3 12h18M3 18h18" />
        <span className="sr-only">Abrir menu</span>
      </button>

      <Dialog
        id={panelId}
        open={open}
        onClose={close}
        aria-label="Menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none flex-col gap-8 overflow-y-auto bg-bg p-4 text-text open:flex md:px-8"
      >
        <button
          type="button"
          className={`${ICON_BUTTON} self-end`}
          onClick={close}
        >
          <Icon path="M5 5l14 14M19 5 5 19" />
          <span className="sr-only">Fechar menu</span>
        </button>

        <nav aria-label="Principal">
          <NavList
            className="flex flex-col items-center gap-4"
            onSelect={close}
          />
        </nav>

        <Button
          href={buyLink.href}
          onClick={close}
          className="w-full max-w-sm self-center"
        >
          {buyLink.label}
        </Button>
      </Dialog>
    </div>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="size-6"
    >
      <path d={path} />
    </svg>
  );
}
