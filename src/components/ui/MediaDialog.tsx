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
      className="m-auto w-full max-w-[min(64rem,calc((100dvh-8rem)*16/9))] flex-col gap-2 bg-bg p-2 text-text backdrop:bg-bg/90 open:flex"
    >
      <IconButton
        icon="close"
        label={closeLabel}
        className="self-end"
        onClick={onClose}
      />
      {children}
    </Dialog>
  );
}
