// src/ui/button/Button.dark.stories.tsx
import type { Meta, StoryObj, Decorator } from "@storybook/react-vite";
import { Button } from "../Button";
import { fn } from "storybook/test";
import { VariantGrid } from "./VariantGrid";

type Story = StoryObj<typeof Button>;

const DarkBg: Decorator = (StoryComp) => (
  <div className="dark min-h-[160px] rounded-lg bg-[#0f172a] p-4">
    <StoryComp />
  </div>
);

const meta = {
  title: "UI/Button/Dark",
  component: Button,
  decorators: [DarkBg],
  parameters: {
    layout: "fullscreen",
    controls: { disable: true },
    actions: { disable: true },
    a11y: {
      config: { rules: [{ id: "color-contrast", enabled: true }] },
    },
  },
  args: { onClick: fn() },
  globals: { theme: "dark" },
} satisfies Meta<typeof Button>;

export default meta;

export const Primary: Story = {
  render: () => <VariantGrid variant="primary" />,
};
export const Secondary: Story = {
  render: () => <VariantGrid variant="secondary" />,
};
export const Outline: Story = {
  render: () => <VariantGrid variant="outline" />,
};
export const Ghost: Story = { render: () => <VariantGrid variant="ghost" /> };
export const Danger: Story = { render: () => <VariantGrid variant="danger" /> };
