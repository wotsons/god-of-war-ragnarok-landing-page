import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";

import { VideoTrailer } from "./VideoTrailer";

const meta = {
  title: "Sections/VideoTrailer",
  component: VideoTrailer,
  parameters: { layout: "centered" },
  args: { className: "w-124 max-w-full" },
} satisfies Meta<typeof VideoTrailer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

/** Loads the real YouTube player. */
export const Open: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole("button", { name: "Assistir ao trailer" }),
    );

    await expect(canvas.getByRole("dialog")).toBeVisible();
  },
};
