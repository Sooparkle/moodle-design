"use client";

import { usePathname } from "next/navigation";
import { DwBackLink } from "@/components/feature/discuss-write";

export function DwOperateShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const role = pathname?.includes("dashboard") ? "운영" : "교수자";

  return (
    <div className="dw-shell">
      <div className="dw-shell-topbar">
        <DwBackLink />
        <span className="dw-role-badge">{role}</span>
      </div>
      {children}
    </div>
  );
}
