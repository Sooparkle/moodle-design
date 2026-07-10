import type { Metadata } from "next";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/v4/v4.css";

/* v4 루트 layout — CSS와 metadata만 담당하는 pass-through.
   크롬(Header/Footer)은 (chrome) 그룹 layout이 씌우고,
   learn/workspace는 그룹 밖에서 자체 셸을 렌더한다(몰입 셸·워크스페이스는
   중첩 layout으로는 부모 크롬을 제거할 수 없으므로 route group으로 분리). */

export const metadata: Metadata = {
  title: "Version 4 | tubeLearn 4B 리뉴얼",
  description:
    "docs/v4_exploration.md 기반 — 몰입 학습 셸, 밀도 워크스페이스, AI 레이어를 적용한 kpbma LMS 리뉴얼 Version 4",
};

export default function V4Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
