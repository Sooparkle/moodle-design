import { V6Shell } from "@/components/v6/inflearn";

export default function V6LearnerLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <V6Shell>{children}</V6Shell>;
}
