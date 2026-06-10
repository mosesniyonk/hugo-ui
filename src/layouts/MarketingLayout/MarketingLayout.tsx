import type { ReactNode } from "react";

interface MarketingLayoutProps {
  navbar?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function MarketingLayout({ navbar, footer, children, className = "" }: MarketingLayoutProps) {
  return (
    <div className={`flex min-h-screen flex-col ${className}`}>
      {navbar}
      <main className="flex-1">{children}</main>
      {footer}
    </div>
  );
}
