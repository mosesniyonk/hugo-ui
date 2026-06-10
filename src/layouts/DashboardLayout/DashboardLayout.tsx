import type { ReactNode } from "react";

interface DashboardLayoutProps {
  sidebar?: ReactNode;
  header?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function DashboardLayout({ sidebar, header, children, className = "" }: DashboardLayoutProps) {
  return (
    <div className={`flex h-screen overflow-hidden ${className}`}>
      {sidebar}
      <div className="flex flex-1 flex-col overflow-hidden">
        {header}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
