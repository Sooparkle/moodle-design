import { DwFlowShell } from "@/components/feature/DwFlowShell";
import "@/styles/feature/discuss-write.css";

export default function DiscussWriteFlowLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DwFlowShell>{children}</DwFlowShell>;
}
