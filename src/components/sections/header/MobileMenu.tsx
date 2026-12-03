"use client";

import { useEffect, useId, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { IconButton } from "@/components/ui/IconButton";
import { buyLink } from "@/content/navigation";

import { NavList } from "./NavList";

/** Matches Tailwind's `xl` breakpoint, where the inline navigation appears. */
const DESKTOP_QUERY = "(min-width: 80rem)";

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
      <IconButton
        icon="menu"
        label="Abrir menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(true)}
      />

      <Dialog
        id={panelId}
        open={open}
        onClose={close}
        aria-label="Menu"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none translate-x-full flex-col gap-8 overflow-y-auto bg-bg p-4 text-text opacity-0 transition-[translate,opacity,display,overlay] transition-discrete duration-(--duration-hover) ease-cinematic open:flex open:translate-x-0 open:opacity-100 md:px-8 starting:open:translate-x-full starting:open:opacity-0"
      >
        <IconButton
          icon="close"
          label="Fechar menu"
          className="self-end"
          onClick={close}
        />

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
