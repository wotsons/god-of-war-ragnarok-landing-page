import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "./Button";

const meta = {
  title: "UI/Button",
  component: Button,
  parameters: { layout: "centered" },
  args: { children: "Compre Agora" },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Outline: Story = {
  args: { variant: "outline", children: "Saiba mais" },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const DisabledOutline: Story = {
  args: { variant: "outline", disabled: true, children: "Saiba mais" },
};

export const InternalLink: Story = {
  args: { href: "#conteudo", children: "Saiba mais" },
};

export const ExternalLink: Story = {
  args: { href: "https://www.playstation.com/pt-br/" },
};
