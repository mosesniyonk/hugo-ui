import type { Meta, StoryObj } from "@storybook/react";
import { Hero1 } from "./Hero1";

const meta: Meta<typeof Hero1> = {
  title: "Sections/Marketing/Hero/Hero1",
  component: Hero1,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof Hero1>;

export const Default: Story = {
  args: {
    badge: "Now in Beta",
    title: "Build beautiful interfaces at lightning speed",
    description:
      "A plug-and-play component library with rich animations, designed to drop into any Next.js, Astro, or Laravel project.",
    primaryCta: { label: "Get Started", href: "#" },
    secondaryCta: { label: "Documentation", href: "#" },
  },
};

export const WithImage: Story = {
  args: {
    badge: "New Release",
    title: "Ship faster with pre-built sections",
    description:
      "Copy, paste, and customize. Every section is built with Tailwind CSS and Framer Motion.",
    primaryCta: { label: "Browse Components", href: "#" },
    secondaryCta: { label: "View on GitHub", href: "#" },
    image: {
      src: "https://placehold.co/1200x600/f5f5f5/a3a3a3?text=App+Screenshot",
      alt: "App screenshot",
    },
  },
};

export const Minimal: Story = {
  args: {
    title: "Simple, powerful, yours",
    description: "No badge, no image, just a clean hero with a single call to action.",
    primaryCta: { label: "Start Building", href: "#" },
  },
};
