import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Header } from "./Header";

// jsdom has no layout and drops the space that browsers keep in the name;
// the E2E suite asserts the exact one.
const EXTERNAL_BUY = /^Compre Agora ?\(site externo\)$/;

describe("Header", () => {
  it("exposes the banner and main navigation landmarks", () => {
    render(<Header />);

    const banner = screen.getByRole("banner");
    expect(
      within(banner).getByRole("navigation", { name: "Principal" }),
    ).toBeInTheDocument();
  });

  it("starts with a link that skips to the content", () => {
    render(<Header />);

    expect(screen.getAllByRole("link")[0]).toHaveAccessibleName(
      "Pular para o conteúdo",
    );
    expect(screen.getAllByRole("link")[0]).toHaveAttribute("href", "#conteudo");
  });

  it("marks only the links that leave the site", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation", { name: "Principal" });

    expect(
      within(nav)
        .getAllByRole("link")
        .map((link) => link.textContent),
    ).toEqual([
      "Vídeos e Telas",
      "Bastidores (site externo)",
      "Comunidade (site externo)",
    ]);
    expect(
      screen.getByRole("link", { name: EXTERNAL_BUY }),
    ).toBeInTheDocument();
  });

  it("describes the logo and hides the ornament", () => {
    render(<Header />);

    expect(screen.getAllByRole("img")).toHaveLength(1);
    expect(screen.getByRole("img")).toHaveAccessibleName(
      "God of War Ragnarök, início",
    );
  });
});
