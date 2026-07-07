import Link from "next/link";
import "@/styles/root.css";
import "@/styles/landing.css";

interface DesignVersion {
  id: string;
  name: string;
  tagline: string;
  description: string;
  href?: string; // 없으면 준비중 카드
  status: string;
}

/* 새 버전을 만들 때는 이 배열에 항목만 추가하면 랜딩 카드가 자동으로 늘어난다. */
const versions: DesignVersion[] = [
  {
    id: "basic",
    name: "Basic Version",
    tagline: "구조 유지 + 재스킨",
    description:
      "site-analysis의 강의 / 강의목록 / 강의상세 / 퀴즈보기 / 퀴즈편집 / 질문은행 6개 화면 골격(셸 A·B)은 그대로 두고, design_guideline.md의 토큰 체계(Okabe-Ito 상태색 3단 · 8px 배수 spacing · 1.25 타이포 스케일)만 적용한 기본 리뉴얼입니다.",
    href: "/basic",
    status: "완료",
  },
  {
    id: "v2",
    name: "Version 2",
    tagline: "다음 버전",
    description: "레이아웃 자체를 재설계하는 다음 리뉴얼 버전이 이 자리에 추가될 예정입니다.",
    status: "준비중",
  },
];

export const metadata = {
  title: "디자인 리뉴얼 버전 선택 | tubeLearn 4B",
};

export default function VersionLandingPage() {
  return (
    <main className="landing-page">
      <p className="landing-eyebrow">kpbma(tubelearn) LMS 리뉴얼</p>
      <h1>디자인 리뉴얼 버전을 선택하세요</h1>
      <p className="landing-desc">
        동일한 6개 화면을 서로 다른 디자인 방향으로 검토하기 위한 버전 비교
        허브입니다. 카드를 선택하면 해당 버전의 프로토타입으로 이동합니다.
      </p>

      <ul className="version-grid">
        {versions.map((v) => {
          const inner = (
            <>
              <span className={`version-status ${v.href ? "" : "pending"}`}>
                {v.status}
              </span>
              <h2>{v.name}</h2>
              <span className="version-tagline">{v.tagline}</span>
              <p>{v.description}</p>
              {v.href && <span className="version-cta">시안 보기 →</span>}
            </>
          );

          return (
            <li key={v.id}>
              {v.href ? (
                <Link href={v.href} className="version-card">
                  {inner}
                </Link>
              ) : (
                <div className="version-card disabled" aria-disabled="true">
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
