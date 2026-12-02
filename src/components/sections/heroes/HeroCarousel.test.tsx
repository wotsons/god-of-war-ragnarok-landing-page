import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HeroCarousel } from "./HeroCarousel";

/** jsdom has no layout: a 300px window over 900px of 300px cards. */
const SIZES = { scrollWidth: 900, clientWidth: 300, offsetWidth: 300 };

beforeEach(() => {
  for (const [name, value] of Object.entries(SIZES)) {
    Object.defineProperty(HTMLElement.prototype, name, {
      configurable: true,
      get: () => value,
    });
  }
  Element.prototype.scrollBy = vi.fn();
});

afterEach(() => {
  for (const name of Object.keys(SIZES)) {
    Reflect.deleteProperty(HTMLElement.prototype, name);
  }
});

function renderCarousel() {
  render(
    <HeroCarousel>
      <li>Kratos</li>
    </HeroCarousel>,
  );

  return {
    scroller: screen.getByRole("group", { name: "Lista de heróis" }),
    previous: screen.getByRole("button", { name: "Herói anterior" }),
    next: screen.getByRole("button", { name: "Próximo herói" }),
  };
}

describe("HeroCarousel with content off screen", () => {
  it("makes the scroller focusable and starts at the first card", () => {
    const { scroller, previous, next } = renderCarousel();

    expect(scroller).toHaveAttribute("tabindex", "0");
    expect(previous).toHaveAttribute("aria-disabled", "true");
    expect(next).toHaveAttribute("aria-disabled", "false");
  });

  it("moves one card at a time and ignores the arrow at the end", async () => {
    const { next, previous } = renderCarousel();

    await userEvent.click(previous);
    await userEvent.click(next);

    expect(Element.prototype.scrollBy).toHaveBeenCalledExactlyOnceWith({
      left: 300,
      behavior: "smooth",
    });
  });

  it("disables the next arrow at the last card", () => {
    const { scroller, previous, next } = renderCarousel();

    act(() => {
      scroller.scrollLeft = 600;
      fireEvent.scroll(scroller);
    });

    expect(next).toHaveAttribute("aria-disabled", "true");
    expect(previous).toHaveAttribute("aria-disabled", "false");
  });
});
