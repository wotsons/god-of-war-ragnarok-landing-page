import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { heroes } from "@/content/heroes";

import { HeroCarousel, SLIDE_INTERVAL } from "./HeroCarousel";

/** jsdom has no layout: cards 300px apart. */
beforeEach(() => {
  vi.useFakeTimers();
  Object.defineProperty(HTMLElement.prototype, "offsetLeft", {
    configurable: true,
    get(this: HTMLElement) {
      return [...(this.parentElement?.children ?? [])].indexOf(this) * 300;
    },
  });
  Element.prototype.scrollBy = vi.fn();
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  Reflect.deleteProperty(HTMLElement.prototype, "offsetLeft");
});

const scroller = () => screen.getByRole("group", { name: "Lista de heróis" });
const button = (name: string) => screen.getByRole("button", { name });
const wait = (slides = 1) =>
  act(() => vi.advanceTimersByTime(SLIDE_INTERVAL * slides));

describe("HeroCarousel", () => {
  it("repeats the list around itself without repeating it to readers", () => {
    const { container } = render(<HeroCarousel heroes={heroes} />);

    expect(container.querySelectorAll("li")).toHaveLength(12);
    expect(screen.getAllByRole("listitem")).toHaveLength(4);
    expect(scroller().scrollLeft).toBe(1200);
  });

  it("advances one card at each interval", () => {
    render(<HeroCarousel heroes={heroes} />);

    wait(2);

    expect(Element.prototype.scrollBy).toHaveBeenCalledTimes(2);
    expect(Element.prototype.scrollBy).toHaveBeenLastCalledWith({
      left: 300,
      behavior: "smooth",
    });
  });

  it("stops with the pause button and resumes with it", () => {
    render(<HeroCarousel heroes={heroes} />);

    fireEvent.click(button("Pausar slide"));
    wait(2);
    expect(Element.prototype.scrollBy).not.toHaveBeenCalled();

    fireEvent.click(button("Reproduzir slide"));
    wait();
    expect(Element.prototype.scrollBy).toHaveBeenCalledOnce();
  });

  it("waits while the pointer or the focus is on the list", () => {
    render(<HeroCarousel heroes={heroes} />);

    fireEvent.pointerEnter(scroller());
    wait();
    fireEvent.pointerLeave(scroller());
    fireEvent.focus(scroller());
    wait();

    expect(Element.prototype.scrollBy).not.toHaveBeenCalled();
  });

  it("waits while the list is off screen", () => {
    let report: IntersectionObserverCallback = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: IntersectionObserverCallback) {
          report = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    render(<HeroCarousel heroes={heroes} />);

    act(() =>
      report(
        [{ isIntersecting: false } as IntersectionObserverEntry],
        {} as IntersectionObserver,
      ),
    );
    wait();

    expect(Element.prototype.scrollBy).not.toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it("waits while the tab is hidden", () => {
    vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    render(<HeroCarousel heroes={heroes} />);

    wait();

    expect(Element.prototype.scrollBy).not.toHaveBeenCalled();
  });

  it("starts paused under reduced motion", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      addEventListener: () => {},
      removeEventListener: () => {},
    } as unknown as MediaQueryList);
    render(<HeroCarousel heroes={heroes} />);

    wait(2);

    expect(button("Reproduzir slide")).toBeInTheDocument();
    expect(Element.prototype.scrollBy).not.toHaveBeenCalled();
  });

  it("moves with the arrows in both directions, without ends", () => {
    render(<HeroCarousel heroes={heroes} />);

    fireEvent.click(button("Herói anterior"));

    expect(Element.prototype.scrollBy).toHaveBeenCalledWith({
      left: -300,
      behavior: "smooth",
    });
  });
});
