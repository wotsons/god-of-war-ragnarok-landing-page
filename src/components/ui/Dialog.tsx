"use client";

import {
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  useEffect,
  useRef,
} from "react";

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), iframe, [tabindex]:not([tabindex="-1"])';

type DialogProps = Omit<
  ComponentPropsWithoutRef<"dialog">,
  "open" | "onClose" | "onKeyDown"
> & {
  open: boolean;
  onClose: () => void;
};

/**
 * Modal dialog on top of the native element, which handles `Esc`, makes the
 * rest of the page inert and returns focus to the opener when it closes.
 */
export function Dialog({ open, onClose, ...props }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    // The handler only wraps Tab, which comes from focusable descendants.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <dialog {...props} ref={ref} onClose={onClose} onKeyDown={wrapFocus} />
  );
}

/** The native element still lets Tab leave for the browser UI; keep it in. */
function wrapFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;

  const items = event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE);
  const first = items[0];
  const last = items[items.length - 1];
  const [edge, target] = event.shiftKey ? [first, last] : [last, first];

  if (document.activeElement === edge) {
    event.preventDefault();
    target?.focus();
  }
}
