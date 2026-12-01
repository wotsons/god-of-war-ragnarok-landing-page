import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Hero } from "./Hero";

describe("Hero", () => {
  it("is a region named by the only top-level heading", () => {
    render(<Hero />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("region", {
        name: "Um mundo mais sombrio e primitivo",
      }),
    ).toBeInTheDocument();
  });

  it("uses the corrected copy", () => {
    render(<Hero />);

    expect(screen.getByText(/ornadas do Olimpo/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Saiba mais" }),
    ).toBeInTheDocument();
  });

  it("links to the store and to the heroes", () => {
    render(<Hero />);

    expect(screen.getByRole("link", { name: /^Compre Agora/ })).toHaveAttribute(
      "href",
      "https://www.playstation.com/pt-br/games/god-of-war-ragnarok/",
    );
    expect(screen.getByRole("link", { name: "Saiba mais" })).toHaveAttribute(
      "href",
      "#herois",
    );
  });

  it("keeps every image decorative", () => {
    render(<Hero />);

    expect(screen.queryAllByRole("img")).toHaveLength(0);
  });
});
