import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, within } from "storybook/test";
import Footer from "./footer";

const IT_INSTITUTE_REGEX = /IT Institute/i;

const meta = {
  component: Footer,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  title: "Layout/Footer",
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(IT_INSTITUTE_REGEX)).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "contact@inst.it.kr" })
    ).toHaveAttribute("href", "mailto:contact@inst.it.kr");
    await expect(
      canvas.getByRole("link", { name: "IT Institute GitHub" })
    ).toHaveAttribute("href", "https://github.com/it-institution");
  },
};

export const Dark: Story = {
  globals: {
    backgrounds: { value: "dark" },
    theme: "dark",
  },
};
