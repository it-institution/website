import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { Input } from "./input";

const meta = {
  args: {
    "aria-label": "Search articles",
    placeholder: "Search articles...",
    type: "text",
  },
  component: Input,
  tags: ["autodocs"],
  title: "UI/Input",
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText("Search articles...");
    await userEvent.type(input, "Fumadocs");
    await expect(input).toHaveValue("Fumadocs");
  },
};

export const Email: Story = {
  args: {
    "aria-label": "Email address",
    placeholder: "contact@inst.it.kr",
    type: "email",
  },
};

export const Disabled: Story = {
  args: {
    "aria-label": "Read-only field",
    disabled: true,
    readOnly: true,
    value: "Read-only value",
  },
};

export const Loading: Story = {
  render: () => (
    <div className="max-w-sm space-y-2">
      <div className="relative">
        <Input
          aria-busy="true"
          aria-label="Searching articles"
          disabled
          placeholder="Loading articles..."
          readOnly
          value="Searching..."
        />
      </div>
      <p className="text-neutral-500 text-xs dark:text-neutral-400">
        Fetching matching articles...
      </p>
    </div>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div className="max-w-sm space-y-2">
      <Input
        aria-describedby="email-error"
        aria-invalid="true"
        aria-label="Email address"
        className="border-red-600 focus-visible:ring-red-600 dark:border-red-400"
        defaultValue="invalid-email"
        type="email"
      />
      <p
        className="text-red-700 text-xs dark:text-red-400"
        id="email-error"
        role="alert"
      >
        유효한 이메일 주소를 입력해 주세요.
      </p>
    </div>
  ),
};

export const Dark: Story = {
  globals: {
    backgrounds: { value: "dark" },
    theme: "dark",
  },
  render: () => (
    <div className="max-w-sm">
      <Input
        aria-label="Search articles"
        className="border-neutral-700 bg-neutral-900 text-neutral-100 placeholder:text-neutral-400"
        placeholder="Search articles..."
      />
    </div>
  ),
};
