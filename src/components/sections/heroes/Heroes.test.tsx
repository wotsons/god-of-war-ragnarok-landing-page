import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Heroes } from "./Heroes";

describe("Heroes", () => {
  it("is a region with the corrected title, target of 'Saiba mais'", () => {
    render(<Heroes />);

    expect(
      screen.getByRole("region", {
        name: "Os maiores heróis dos Nove Reinos",
      }),
    ).toHaveAttribute("id", "herois");
  });

  it("names the four heroes as real text with uniform capitalisation", () => {
    render(<Heroes />);

    expect(
      within(screen.getByRole("list"))
        .getAllByRole("heading", { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(["Kratos", "Atreus", "Freya", "Angrboda"]);
  });

  it("has nothing to click while every card fits", () => {
    render(<Heroes />);

    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.getByRole("group")).not.toHaveAttribute("tabindex");
  });
});
