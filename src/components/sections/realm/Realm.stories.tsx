import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent, within } from "storybook/test";

import { Realm } from "./Realm";

const meta = {
  title: "Sections/Realm",
  component: Realm,
} satisfies Meta<typeof Realm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  globals: { viewport: { value: "desktop" } },
};

export const Mobile: Story = {
  globals: { viewport: { value: "mobile" } },
};

export const PictureOpen: Story = {
  globals: { viewport: { value: "desktop" } },
  play: async ({ canvasElement }) => {
    const [first] = within(canvasElement).getAllByRole("button");
    await userEvent.click(first!);
  },
};
