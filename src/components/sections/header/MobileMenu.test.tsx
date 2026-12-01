import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { MobileMenu } from "./MobileMenu";

async function openMenu() {
  const user = userEvent.setup();
  render(<MobileMenu />);
  const trigger = screen.getByRole("button", { name: "Abrir menu" });

  await user.click(trigger);

  return { user, trigger, panel: screen.getByRole("dialog", { name: "Menu" }) };
}

describe("MobileMenu", () => {
  it("starts closed", () => {
    render(<MobileMenu />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Abrir menu" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("opens a panel with the navigation and the purchase link", async () => {
    const { trigger, panel } = await openMenu();

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(trigger).toHaveAttribute("aria-controls", panel.id);
    expect(within(panel).getAllByRole("link")).toHaveLength(4);
  });

  it("closes with its close button", async () => {
    const { user, trigger } = await openMenu();

    await user.click(screen.getByRole("button", { name: "Fechar menu" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when a link is chosen", async () => {
    const { user } = await openMenu();

    await user.click(screen.getByRole("link", { name: "Vídeos e Telas" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
