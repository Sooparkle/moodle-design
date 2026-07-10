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
    tagline: "IA 재설계",
    description:
      "동일한 6개 화면·mock 데이터를 유지하되, docs/design_guideline_v2.md의 3-레이어 모델(범용 UI 문법·도메인 IA·교수설계)과 화면 유형별 우선순위에 따라 정보구조·컴포넌트를 재설계했습니다(카드 전체 클릭, task-list 활동 행, CTA 위계 단일화 등).",
    href: "/v2",
    status: "완료",
  },
  {
    id: "v4",
    name: "Version 4",
    tagline: "화면 안의 경험 재발명",
    description:
      "docs/v4_exploration.md의 세 방향을 모두 적용해 처음으로 6개 화면 프레임을 깬 버전입니다 — 강의(수강)를 차시 로비와 몰입 학습 셸로 분리하고(①), 퀴즈 편집·질문 은행을 키보드 중심 워크스페이스 하나로 병합하고(②), 자연어 검색·교안 근거 Q&A·문항 초안 생성을 AI 레이어로 얹었습니다(③, 목업).",
    href: "/v4",
    status: "완료",
  },
  {
    id: "v5",
    name: "Version 5",
    tagline: "동일 페이지 UIUX 비교 실험",
    description:
      "basic과 같은 6개 페이지를 유지하되 프레임 자체를 바꿔 봅니다. 업무 보드형은 강좌·차시·문항을 상태별 작업 카드로 재구성하고, 콘솔형은 교수자/운영자 반복 작업에 맞춘 고밀도 테이블·패널 UI로 재해석합니다.",
    href: "/v5",
    status: "진행",
  },
  {
    id: "v6",
    name: "Version 6",
    tagline: "인프런형 강의 마켓 UI",
    description:
      "basic의 6개 페이지 골격과 mock 데이터는 그대로 유지하면서, 인프런처럼 밝은 강의 마켓플레이스 톤으로 재스킨한 버전입니다. 민트 CTA, 썸네일 중심 강의 카드, pill 필터, 상세 히어로, 정돈된 운영자 테이블을 적용했습니다.",
    href: "/v6",
    status: "신규",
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
        같은 LMS·같은 mock 데이터를 서로 다른 디자인 방향으로 검토하기 위한
        버전 비교 허브입니다. basic·v2는 동일한 6개 화면의 재해석이고,
        v4부터는 화면 구성 자체가 달라집니다(로비/몰입 분리 · 편집 화면 통합
        · AI 레이어). 카드를 선택하면 해당 버전의 프로토타입으로 이동합니다.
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
