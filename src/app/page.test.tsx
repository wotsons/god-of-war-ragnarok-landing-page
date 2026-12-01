import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "./page";

describe("Home", () => {
  it("has a single top-level heading", () => {
    render(<Home />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("states that this is an unaffiliated fan project", () => {
    render(<Home />);

    expect(screen.getByText(/sem vínculo com a Sony/i)).toBeInTheDocument();
  });
});
