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

interface FeatureEntry {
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

/* 새 기능을 만들 때는 이 배열에 항목만 추가하면 Feature 카드가 자동으로 늘어난다. */
const features: FeatureEntry[] = [
  {
    id: "discuss-write",
    name: "토론-글쓰기",
    tagline: "단계형 토론-글쓰기 활동",
    description:
      "버전 재스킨 실험과 달리 신규 학습 활동의 기능 화면을 탐색하는 트랙입니다. 영상 근거 수집 → 개별 초안 → 동료평가 → 소그룹 토론 → 수정 글쓰기 → 교수자 첨삭 → 운영 분석까지, docs/feature_discusswrite_plan.md의 계획을 화면으로 프로토타이핑합니다.",
    href: "/feature/discuss-write",
    status: "계획",
  },
  {
    id: "discuss-write-v2",
    name: "토론-글쓰기 v2",
    tagline: "카드형/트위터풍 재해석",
    description:
      "docs/feature_discusswrite_discussion_v2_exploration.md의 판단 근거를 바탕으로, 토론-글쓰기의 학습자 플로우 4개 화면(초안·동료평가·토론·수정)을 카드 헤더·인라인 컴포저 같은 카드형/트위터풍 시각 문법으로 재구성한 트랙입니다. 데이터·게이팅 로직은 v1과 동일하고, 좋아요류 참여 메커닉은 도입하지 않았습니다.",
    href: "/feature/discuss-write-v2",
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

      <section className="feature-section">
        <p className="landing-eyebrow">Feature — 기능 프로토타입</p>
        <h2 className="feature-section-title">버전 비교를 넘어선 기능 화면</h2>
        <p className="landing-desc">
          basic·v2·v4·v5·v6는 같은 6개 화면을 다른 UI로 재해석한 비교
          실험입니다. 아래 Feature는 그 실험을 넘어, LMS에 없던 새로운 학습
          활동을 처음부터 설계하고 프로토타이핑하는 트랙입니다.
        </p>

        <p className="feature-motivation">
          이 기능은 토론 게시판과 글쓰기 과제를 조합한 화면이 아닙니다. 영상에서
          근거를 수집하고, 자기 생각을 먼저 제출한 뒤, 배정된 동료의 글을
          평가하고, 소규모 토론을 거쳐, 기존 글을 수정하도록 운영하는 단계형
          학습 활동입니다. UI는 정상 순서뿐 아니라 마감, 미제출, 조원 이탈,
          지각 제출까지 통제하는 상태 머신을 기반으로 합니다. 아래 두 카드는
          같은 설계 원칙 위에서 화면 UI만 다르게 프로토타이핑한 트랙입니다.
        </p>

        <div className="feature-source-video">
          <h3>이 기능의 출발점이 된 영상</h3>
          <p className="feature-source-video-desc">
            discuss-write는 아래 영상의 주장을 소재로 설계했습니다. draft 화면의
            예시 초안·인용도 이 영상 기준입니다.
          </p>
          <div className="feature-video-embed">
            <iframe
              src="https://www.youtube.com/embed/IXlRV2e2M2w"
              title="discuss-write의 기반이 된 영상"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        <ul className="version-grid">
          {features.map((f) => {
            const inner = (
              <>
                <span
                  className={`version-status ${f.href ? "" : "pending"}`}
                >
                  {f.status}
                </span>
                <h2>{f.name}</h2>
                <span className="version-tagline">{f.tagline}</span>
                <p>{f.description}</p>
                {f.href && <span className="version-cta">계획 보기 →</span>}
              </>
            );

            return (
              <li key={f.id}>
                {f.href ? (
                  <Link href={f.href} className="version-card feature-card">
                    {inner}
                  </Link>
                ) : (
                  <div
                    className="version-card feature-card disabled"
                    aria-disabled="true"
                  >
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
