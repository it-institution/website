import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

const meta = {
  component: Avatar,
  tags: ["autodocs"],
  title: "UI/Avatar",
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithFallback: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("IT")).toBeVisible();
  },
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarFallback className="bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-100">
          IT
        </AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback className="bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900">
          IN
        </AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <output
      aria-busy="true"
      aria-label="Loading member avatars"
      className="flex items-center gap-4"
    >
      <div className="h-10 w-10 animate-pulse rounded-full bg-neutral-200 dark:bg-neutral-800" />
      <div className="space-y-2">
        <div className="h-3.5 w-24 animate-pulse rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-3 w-16 animate-pulse rounded bg-neutral-100 dark:bg-neutral-900" />
      </div>
    </output>
  ),
};

export const ErrorFallback: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage alt="Broken profile" src="data:image/png;base64," />
        <AvatarFallback className="bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200">
          ER
        </AvatarFallback>
      </Avatar>
      <span className="text-neutral-600 text-sm dark:text-neutral-300">
        Fallback initials shown when image fails to load
      </span>
    </div>
  ),
};

export const Dark: Story = {
  globals: {
    backgrounds: { value: "dark" },
    theme: "dark",
  },
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarFallback className="bg-neutral-800 text-neutral-100">
          IT
        </AvatarFallback>
      </Avatar>
      <span className="text-neutral-200 text-sm">IT Institute Member</span>
    </div>
  ),
};
