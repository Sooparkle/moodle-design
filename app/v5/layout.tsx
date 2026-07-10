import type { Metadata } from "next";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/v5/v5.css";
import "@/styles/v5/board.css";
import "@/styles/v5/console.css";

export const metadata: Metadata = {
  title: "Version 5 | tubeLearn UIUX 비교 실험",
  description:
    "동일 6개 LMS 페이지를 업무 보드형과 콘솔형 고밀도 UI로 재해석한 v5 시안",
};

export default function V5Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
