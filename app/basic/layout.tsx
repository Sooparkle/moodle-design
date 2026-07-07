import type { Metadata } from "next";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Basic Version | tubeLearn 4B 리뉴얼",
  description:
    "구조 유지 + 재스킨 방식으로 design_guideline.md 토큰을 적용한 kpbma LMS 리뉴얼 Basic Version",
};

export default function BasicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
