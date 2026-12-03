import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { RevealObserver } from "./RevealObserver";

let intersect: (target: Element) => void = () => {};

function stubBrowser({ reduced = false } = {}) {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: object[]) => void) {
        intersect = (target) => callback([{ target, isIntersecting: true }]);
      }
      observe() {}
      unobserve() {}
      disconnect() {}
    },
  );
  vi.spyOn(window, "matchMedia").mockReturnValue({
    matches: reduced,
  } as MediaQueryList);
}

/** jsdom has no layout: place every marked element below the window. */
function renderBelowTheFold() {
  vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({
    top: 5000,
  } as DOMRect);

  return render(
    <>
      <ul data-reveal-group data-testid="group">
        <li data-reveal>
          <a href="#x">Primeiro</a>
        </li>
        <li data-reveal>Segundo</li>
      </ul>
      <p data-reveal>Sozinho</p>
      <RevealObserver />
    </>,
  );
}

const state = (element: Element) => element.getAttribute("data-reveal-state");

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("RevealObserver", () => {
  it("hides what is below the window and shows it when it arrives", () => {
    stubBrowser();
    renderBelowTheFold();
    const group = screen.getByTestId("group");
    const alone = screen.getByText("Sozinho");
    expect(state(group)).toBe("hidden");
    expect(state(alone)).toBe("hidden");

    act(() => intersect(group));

    expect(state(group)).toBe("shown");
    expect(state(alone)).toBe("hidden");
  });

  it("shows a hidden group as soon as it receives focus", () => {
    stubBrowser();
    renderBelowTheFold();

    act(() => screen.getByRole("link").focus());

    expect(state(screen.getByTestId("group"))).toBe("shown");
  });

  it("hides nothing under reduced motion", () => {
    stubBrowser({ reduced: true });
    renderBelowTheFold();

    expect(state(screen.getByTestId("group"))).toBeNull();
  });
});
