import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { weapons } from "@/content/weapons";

import { WeaponCard } from "./WeaponCard";

const meta = {
  title: "Sections/Weapons/WeaponCard",
  component: WeaponCard,
  decorators: [
    (Story) => (
      <ul className="max-w-[47rem]">
        <Story />
      </ul>
    ),
  ],
} satisfies Meta<typeof WeaponCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Axe: Story = { args: weapons[0]! };

export const Bow: Story = { args: weapons[1]! };
