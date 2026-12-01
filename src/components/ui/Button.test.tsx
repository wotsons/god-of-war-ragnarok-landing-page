import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "./Button";

// jsdom has no layout and drops the space that browsers keep in the name;
// the E2E suite asserts the exact one.
const EXTERNAL_BUY = /^Compre Agora ?\(site externo\)$/;

describe("Button", () => {
  it("renders a button that does not submit forms by default", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Saiba mais</Button>);
    const button = screen.getByRole("button", { name: "Saiba mais" });

    await userEvent.click(button);

    expect(button).toHaveAttribute("type", "button");
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("does not respond while disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Saiba mais
      </Button>,
    );

    await userEvent.click(screen.getByRole("button"));

    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders a link when it has a destination", () => {
    render(<Button href="#conteudo">Saiba mais</Button>);

    expect(screen.getByRole("link", { name: "Saiba mais" })).toHaveAttribute(
      "href",
      "#conteudo",
    );
  });

  it("identifies links to other sites", () => {
    render(<Button href="https://example.com/">Compre Agora</Button>);

    expect(
      screen.getByRole("link", { name: EXTERNAL_BUY }),
    ).toBeInTheDocument();
  });
});
