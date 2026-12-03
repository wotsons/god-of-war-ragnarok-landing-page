import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Weapons } from "./Weapons";

const meta = {
  title: "Sections/Weapons",
  component: Weapons,
} satisfies Meta<typeof Weapons>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  globals: { viewport: { value: "desktop" } },
};

export const Mobile: Story = {
  globals: { viewport: { value: "mobile" } },
};
