import { render, screen, within } from "@testing-library/react";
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

  it("groups in-page and official links in named navigations", () => {
    render(<Footer />);

    const hrefs = (name: string) =>
      within(screen.getByRole("navigation", { name }))
        .getAllByRole("link")
        .map((link) => link.getAttribute("href"));
    expect(hrefs("Explorar")).toEqual(["#herois", "#reino-nordico", "#armas"]);
    expect(hrefs("Oficial")).toHaveLength(2);
  });

  it("credits the design and its licence, and links the repository", () => {
    render(<Footer />);

    for (const href of [
      "https://www.figma.com/community/file/1181985322874464822/landing-page-god-of-war",
      "https://www.figma.com/@matheusdias20",
      "https://creativecommons.org/licenses/by/4.0/deed.pt-br",
      "https://github.com/wotsons/god-of-war-ragnarok-landing-page",
    ]) {
      expect(
        screen
          .getAllByRole("link")
          .filter((link) => link.getAttribute("href") === href),
      ).toHaveLength(1);
    }
  });
});
