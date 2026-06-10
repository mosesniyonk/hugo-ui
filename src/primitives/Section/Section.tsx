import { motion, type HTMLMotionProps } from "framer-motion";
import { staggerContainer } from "@hugo-ui/lib/animations";

interface SectionProps extends HTMLMotionProps<"section"> {
  spacing?: "default" | "compact" | "spacious";
}

const spacingClasses = {
  compact: "py-12 lg:py-16",
  default: "py-[var(--section-padding-y)] lg:py-[var(--section-padding-y-lg)]",
  spacious: "py-24 lg:py-32",
};

export function Section({ spacing = "default", className = "", children, ...props }: SectionProps) {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
      className={`${spacingClasses[spacing]} ${className}`}
      {...props}
    >
      {children}
    </motion.section>
  );
}
