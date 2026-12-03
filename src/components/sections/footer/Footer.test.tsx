import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Footer } from "./Footer";

describe("Footer", () => {
  it("states that this is a fan project, in the exact words of the spec", () => {
    render(<Footer />);

    expect(
      screen.getByText(
        "Projeto de fã, sem fins comerciais e sem vínculo com a Sony. Marcas e imagens pertencem aos seus donos.",
      ),
    ).toBeInTheDocument();
  });

  it("credits the design and its licence, and links the repository", () => {
    render(<Footer />);

    expect(
      screen
        .getAllByRole("link")
        .map((link) => [link.textContent, link.getAttribute("href")]),
    ).toEqual([
      [
        "Landing Page God of War (site externo)",
        "https://www.figma.com/community/file/1181985322874464822/landing-page-god-of-war",
      ],
      ["Matheus Vieira (site externo)", "https://www.figma.com/@matheusdias20"],
      [
        "CC BY 4.0 (site externo)",
        "https://creativecommons.org/licenses/by/4.0/deed.pt-br",
      ],
      [
        "Código no GitHub (site externo)",
        "https://github.com/wotsons/god-of-war-ragnarok-landing-page",
      ],
    ]);
  });
});
