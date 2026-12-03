import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Weapons } from "./Weapons";

describe("Weapons", () => {
  it("is a region with a title and one heading per weapon", () => {
    render(<Weapons />);

    expect(
      screen.getByRole("region", { name: "Armas Lendárias" }),
    ).toHaveAttribute("id", "armas");
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
    expect(screen.getByText(/de maneiras inéditas/)).toBeInTheDocument();
  });

  it("gives the two identical buttons distinct names", () => {
    render(<Weapons />);

    // jsdom may drop the space between the text nodes of the name.
    for (const name of [
      /^Saiba mais\s*sobre o machado/,
      /^Saiba mais\s*sobre o arco/,
    ]) {
      expect(screen.getByRole("link", { name })).toHaveAttribute(
        "href",
        expect.stringContaining("god-of-war-combat-refresher-course"),
      );
    }
  });
});
