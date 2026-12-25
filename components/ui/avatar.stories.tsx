import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

const meta = {
  component: Avatar,
  tags: ["autodocs"],
  title: "UI/Avatar",
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithFallback: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarFallback>IT</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage
          alt="IT Institution"
          src="https://avatars.githubusercontent.com/u/155903647?s=200&v=4"
        />
        <AvatarFallback>IN</AvatarFallback>
      </Avatar>
    </div>
  ),
};
