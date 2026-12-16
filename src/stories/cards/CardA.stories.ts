import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardA } from "./CardA";

const meta = {
  title: "Cards/Card A",
  component: CardA,
  parameters: { layout: "centered" },
} satisfies Meta<typeof CardA>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: "Changed only by PR A" } };
