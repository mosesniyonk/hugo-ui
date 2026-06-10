import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Primitives/Button",
  component: Button,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: "Get Started", variant: "primary", size: "md" },
};

export const Secondary: Story = {
  args: { children: "Learn More", variant: "secondary", size: "md" },
};

export const Outline: Story = {
  args: { children: "Contact Us", variant: "outline", size: "md" },
};

export const Ghost: Story = {
  args: { children: "Cancel", variant: "ghost", size: "md" },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4 p-8">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};
