import V4Header from "@/components/v4/layout/V4Header";
import Footer from "@/components/layout/Footer";

/* 크롬이 있는 v4 영역(허브·로비) — 몰입 셸/워크스페이스는 이 그룹 밖.
   헤더는 검색창이 자연어 질의(③-1)로 바뀐 V4Header. */

export default function V4ChromeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <V4Header homeHref="/v4" />
      {children}
      <Footer />
    </>
  );
}
