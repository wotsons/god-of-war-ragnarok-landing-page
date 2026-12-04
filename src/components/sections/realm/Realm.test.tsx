import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Realm } from "./Realm";

// jsdom may drop the space between the two text nodes of the name.
const SERPENT = /Ampliar:\s*Kratos e Atreus diante da Serpente do Mundo/;
const DESCRIPTION = "Kratos e Atreus diante da Serpente do Mundo";

describe("Realm", () => {
  it("is a region with the title, target of 'Vídeos e Telas'", () => {
    render(<Realm />);

    expect(
      screen.getByRole("region", { name: "Lute no Reino Nórdico" }),
    ).toHaveAttribute("id", "reino-nordico");
    expect(screen.getByText(/deuses do Olimpo/)).toBeInTheDocument();
  });

  it("offers three pictures as buttons that describe them", () => {
    render(<Realm />);

    expect(screen.getAllByRole("button", { name: /^Ampliar:/ })).toHaveLength(
      3,
    );
  });

  it("renders the large picture only once chosen, and keeps it to leave", async () => {
    const user = userEvent.setup();
    render(<Realm />);
    expect(
      screen.queryByRole("img", { name: DESCRIPTION }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: SERPENT }));

    expect(screen.getByRole("dialog", { name: DESCRIPTION })).toContainElement(
      screen.getByRole("img", { name: DESCRIPTION }),
    );

    await user.click(screen.getByRole("button", { name: "Fechar imagem" }));

    // Closed, so out of reach, but still there for the fade.
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByAltText(DESCRIPTION)).toBeInTheDocument();
  });
});
