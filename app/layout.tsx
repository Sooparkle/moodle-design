import type { Metadata } from "next";
import "@/styles/root.css";

export const metadata: Metadata = {
  title: "tubeLearn 4B 리뉴얼 버전 허브",
  description: "kpbma(tubelearn) LMS 디자인 리뉴얼 버전 비교 허브",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
