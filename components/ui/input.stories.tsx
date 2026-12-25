import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Input } from "./input";

const meta = {
  args: {
    placeholder: "Search articles...",
    type: "text",
  },
  component: Input,
  tags: ["autodocs"],
  title: "UI/Input",
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Email: Story = {
  args: {
    placeholder: "contact@inst.it.kr",
    type: "email",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: "Read-only value",
  },
};
