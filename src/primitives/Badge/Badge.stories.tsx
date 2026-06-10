import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Primitives/Badge",
  component: Badge,
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "success", "warning", "error", "info"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = { args: { children: "Badge" } };
export const Success: Story = { args: { children: "Active", variant: "success" } };
export const Warning: Story = { args: { children: "Pending", variant: "warning" } };
export const Error: Story = { args: { children: "Failed", variant: "error" } };
export const Info: Story = { args: { children: "Beta", variant: "info" } };

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-2 p-8">
      <Badge>Default</Badge>
      <Badge variant="success">Active</Badge>
      <Badge variant="warning">Pending</Badge>
      <Badge variant="error">Failed</Badge>
      <Badge variant="info">Beta</Badge>
    </div>
  ),
};
