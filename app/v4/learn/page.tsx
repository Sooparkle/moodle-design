import FocusShell from "@/components/v4/learn/FocusShell";
import { learnQueue } from "@/data/v4";
import "@/styles/v4/focus.css";

export const metadata = { title: "몰입 학습 | tubeLearn 4B v4 시안" };

/* ① 몰입 학습 셸 — (chrome) 그룹 밖이라 Header/Footer가 없다.
   ?at=<index>로 로비에서 임의 활동에 진입한다(§1.4). */

export default async function LearnPage({
  searchParams,
}: {
  searchParams: Promise<{ at?: string }>;
}) {
  const { at } = await searchParams;
  const parsed = Number.parseInt(at ?? "0", 10);
  const initialIndex = Number.isNaN(parsed)
    ? 0
    : Math.min(Math.max(parsed, 0), learnQueue.length - 1);

  return <FocusShell initialIndex={initialIndex} />;
}
