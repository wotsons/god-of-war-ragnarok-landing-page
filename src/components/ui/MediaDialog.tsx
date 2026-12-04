"use client";

import type { ReactNode } from "react";

import { Dialog } from "./Dialog";
import { IconButton } from "./IconButton";

type MediaDialogProps = {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the dialog. */
  title: string;
  closeLabel: string;
  children: ReactNode;
};

/**
 * Dialog for a 16:9 video or picture: as wide as it can be while the media and
 * the close button still fit the window height.
 */
export function MediaDialog({
  open,
  onClose,
  title,
  closeLabel,
  children,
}: MediaDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-label={title}
      // Fades and grows in, and out again. Fixed by hand because a browser
      // without `overlay` drops it from the top layer while it is leaving.
      className="fixed inset-0 z-50 m-auto h-fit w-full max-w-[min(64rem,calc((100dvh-8rem)*16/9))] scale-95 flex-col gap-2 bg-bg p-2 text-text opacity-0 transition-[scale,opacity,display,overlay] transition-discrete duration-(--duration-hover) ease-cinematic backdrop:bg-bg/90 backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-(--duration-hover) open:flex open:scale-100 open:opacity-100 open:backdrop:opacity-100 starting:open:scale-95 starting:open:opacity-0 starting:open:backdrop:opacity-0"
    >
      <IconButton
        icon="close"
        label={closeLabel}
        className="self-end"
        onClick={onClose}
      />
      {/* Keeps its size while leaving, when the player is already gone. */}
      <div className="aspect-video w-full">{children}</div>
    </Dialog>
  );
}
