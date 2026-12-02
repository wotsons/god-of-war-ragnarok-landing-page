import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Heroes } from "./Heroes";

const meta = {
  title: "Sections/Heroes",
  component: Heroes,
} satisfies Meta<typeof Heroes>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Desktop: Story = {
  globals: { viewport: { value: "desktop" } },
};

export const Mobile: Story = {
  globals: { viewport: { value: "mobile" } },
};
