import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardB } from "./CardB";

const meta = {
  title: "Cards/Card B",
  component: CardB,
  parameters: { layout: "centered" },
} satisfies Meta<typeof CardB>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: "Changed only by PR B" } };
