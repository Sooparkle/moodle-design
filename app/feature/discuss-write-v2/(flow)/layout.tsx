import { DwFlowShellV2 } from "@/components/feature-v2/DwFlowShellV2";
import "@/styles/feature-v2/discuss-write-v2.css";

export default function DiscussWriteV2FlowLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <DwFlowShellV2>{children}</DwFlowShellV2>;
}
