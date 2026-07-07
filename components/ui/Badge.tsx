/* 상태 배지 — design_guideline.md §2 semantic 토큰 3단 조합.
   색만으로 상태를 전달하지 않도록 항상 텍스트를 병기한다. */

export type BadgeTone = "success" | "info" | "warning" | "danger" | "neutral";

export default function Badge({
  tone = "neutral",
  children,
}: {
  tone?: BadgeTone;
  children: React.ReactNode;
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
