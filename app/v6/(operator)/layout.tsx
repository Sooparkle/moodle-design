import { V6OperatorShell } from "@/components/v6/OperatorShell";

export default function V6OperatorLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <V6OperatorShell>{children}</V6OperatorShell>;
}
