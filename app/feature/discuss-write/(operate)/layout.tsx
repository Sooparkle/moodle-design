import { DwOperateShell } from "@/components/feature/DwOperateShell";
import "@/styles/feature/discuss-write.css";

export default function DiscussWriteOperateLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DwOperateShell>{children}</DwOperateShell>;
}
