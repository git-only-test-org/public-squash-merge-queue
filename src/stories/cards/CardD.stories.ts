import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardD } from "./CardD";

const meta = {
  title: "Cards/Card D",
  component: CardD,
  parameters: { layout: "centered" },
} satisfies Meta<typeof CardD>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: "Changed only by PR D" } };
