import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { heroes } from "@/content/heroes";

import { HeroCard } from "./HeroCard";

const meta = {
  title: "Sections/HeroCard",
  component: HeroCard,
  parameters: { layout: "centered" },
  decorators: [
    // The card takes its width from the list around it.
    (Story) => (
      <ul className="grid w-92 grid-cols-1 [&>li]:w-full xl:[&>li]:w-full">
        <Story />
      </ul>
    ),
  ],
  args: heroes[2],
} satisfies Meta<typeof HeroCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Freya: Story = {};

export const Kratos: Story = { args: heroes[0] };
