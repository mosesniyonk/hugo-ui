import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./Card";
import { Button } from "../Button";

const meta: Meta<typeof Card> = {
  title: "Primitives/Card",
  component: Card,
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <div className="p-8 max-w-sm">
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>A short description goes here.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-neutral-600 dark:text-neutral-300">
            Card content with whatever you need inside.
          </p>
        </CardContent>
        <CardFooter>
          <Button size="sm">Action</Button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const WithHover: Story = {
  render: () => (
    <div className="p-8 max-w-sm">
      <Card hover>
        <CardHeader>
          <CardTitle>Hover me</CardTitle>
          <CardDescription>This card lifts on hover.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-neutral-600 dark:text-neutral-300">
            Smooth lift animation with shadow.
          </p>
        </CardContent>
      </Card>
    </div>
  ),
};
