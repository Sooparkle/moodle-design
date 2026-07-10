import type { Metadata } from "next";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/v2/redesign.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Version 2 | tubeLearn 4B 리뉴얼",
  description:
    "docs/design_guideline_v2.md 기반으로 IA·레이아웃을 재설계한 kpbma LMS 리뉴얼 Version 2",
};

export default function V2Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Header homeHref="/v2" />
      {children}
      <Footer />
    </>
  );
}
