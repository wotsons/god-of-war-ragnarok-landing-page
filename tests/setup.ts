import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(cleanup);

// jsdom implements neither modal dialogs, media queries nor size observation.
// These stubs cover only what unit tests observe; focus, `Esc` and scrolling
// are tested in the browser.
HTMLDialogElement.prototype.showModal ??= function showModal() {
  this.open = true;
};
HTMLDialogElement.prototype.close ??= function close() {
  if (!this.open) return;
  this.open = false;
  this.dispatchEvent(new Event("close"));
};
window.matchMedia ??= (query) =>
  Object.assign(new EventTarget(), {
    matches: false,
    media: query,
  }) as MediaQueryList;
window.ResizeObserver ??= class implements ResizeObserver {
  constructor(private readonly callback: ResizeObserverCallback) {}
  // Like the real one, reports the element once as soon as it is observed.
  observe() {
    this.callback([], this);
  }
  unobserve() {}
  disconnect() {}
};
