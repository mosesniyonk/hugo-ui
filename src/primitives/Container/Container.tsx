import type { HTMLAttributes } from "react";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "default" | "narrow" | "wide";
}

const sizeClasses = {
  narrow: "max-w-4xl",
  default: "max-w-[var(--container-max)]",
  wide: "max-w-[90rem]",
};

export function Container({ size = "default", className = "", children, ...props }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-[var(--container-padding)] ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
