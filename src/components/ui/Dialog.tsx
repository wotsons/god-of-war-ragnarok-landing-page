"use client";

import {
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  useEffect,
  useRef,
} from "react";

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), iframe, [tabindex]:not([tabindex="-1"]):not([data-focus-guard])';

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
export function Dialog({ open, onClose, children, ...props }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const guardRef = useRef<HTMLSpanElement>(null);
  // Set while focus is only passing through the guard, backwards.
  const leaving = useRef(false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    // No dependency list: `open` can stay true while the element was closed
    // and the caller changed what it shows before hearing about it.
  });

  return (
    // The handler only wraps Tab, which comes from focusable descendants.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <dialog
      {...props}
      ref={ref}
      // `close` is delivered after the dialog closed. If it was reopened in the
      // meantime, the stale event must not close it again.
      onClose={() => {
        if (!ref.current?.open) onClose();
      }}
      onKeyDown={(event) => {
        leaving.current = false;
        wrapFocus(event, guardRef.current, () => (leaving.current = true));
      }}
    >
      {children}
      {/*
       * Keys pressed inside an iframe never reach this document, so Tab can
       * leave an embedded player unnoticed. It lands here and starts over.
       */}
      {/* eslint-disable jsx-a11y/no-static-element-interactions, jsx-a11y/no-noninteractive-tabindex -- focus guard, not a control */}
      <span
        ref={guardRef}
        data-focus-guard
        tabIndex={0}
        onFocus={() => {
          if (leaving.current) leaving.current = false;
          else ref.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
        }}
      />
      {/* eslint-enable jsx-a11y/no-static-element-interactions, jsx-a11y/no-noninteractive-tabindex */}
    </dialog>
  );
}

/**
 * The native element still lets Tab leave for the browser UI; keep it in.
 *
 * Going backwards from the first item, focus moves to the guard and the browser
 * carries on from there, which takes it into an iframe's last control. Focusing
 * the iframe itself would not: Firefox then leaves it without going inside.
 */
function wrapFocus(
  event: KeyboardEvent<HTMLDialogElement>,
  guard: HTMLElement | null,
  passThrough: () => void,
) {
  if (event.key !== "Tab") return;

  const items = event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE);
  const first = items[0];
  const last = items[items.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    passThrough();
    guard?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first?.focus();
  }
}
