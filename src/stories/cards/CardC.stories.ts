import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardC } from "./CardC";

const meta = {
  title: "Cards/Card C",
  component: CardC,
  parameters: { layout: "centered" },
} satisfies Meta<typeof CardC>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: "Changed only by PR C" } };
