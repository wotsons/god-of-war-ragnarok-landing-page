import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { VideoTrailer } from "./VideoTrailer";

const TITLE = "Trailer de revelação de God of War Ragnarök";

async function openTrailer() {
  const user = userEvent.setup();
  render(<VideoTrailer />);

  await user.click(screen.getByRole("button", { name: "Assistir ao trailer" }));

  return user;
}

describe("VideoTrailer", () => {
  it("has no player before the click", () => {
    render(<VideoTrailer />);

    expect(screen.queryByTitle(TITLE)).not.toBeInTheDocument();
  });

  it("loads the privacy-enhanced player in a dialog", async () => {
    await openTrailer();

    expect(screen.getByRole("dialog", { name: TITLE })).toBeInTheDocument();
    expect(screen.getByTitle(TITLE)).toHaveAttribute(
      "src",
      expect.stringMatching(
        /^https:\/\/www\.youtube-nocookie\.com\/embed\/x6oF3Jxu7X0\?/,
      ),
    );
  });

  it("removes the player when closed, which stops the video", async () => {
    const user = await openTrailer();

    await user.click(screen.getByRole("button", { name: "Fechar vídeo" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByTitle(TITLE)).not.toBeInTheDocument();
  });
});
