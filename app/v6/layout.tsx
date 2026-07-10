import type { Metadata } from "next";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/v6/tokens.css";
import "@/styles/v6/inflearn.css";

export const metadata: Metadata = {
  title: "Version 6 | tubeLearn Inflearn-style Renewal",
  description:
    "basic 데이터를 한국형 강의 마켓플레이스 UIUX로 재해석한 v6 시안",
};

export default function V6Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="v6-theme">{children}</div>;
}
