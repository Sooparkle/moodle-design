import Link from "next/link";
import { DwScreenAccordionList } from "@/components/feature/DwScreenAccordionList";
import "@/styles/feature/discuss-write.css";

interface RoadmapPhase {
  id: string;
  phase: string;
  title: string;
  summary: string;
}

/* Phase 0~6 로드맵 — docs/feature_discusswrite_plan.md §3~6 요약 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const roadmap: RoadmapPhase[] = [
  {
    id: "phase-0",
    phase: "Phase 0",
    title: "운영 규칙과 상태 머신",
    summary:
      "개인·그룹·활동 3수준 상태를 분리하고, 미제출·인원 부족·지각·재제출 예외 정책을 UI보다 먼저 정의합니다.",
  },
  {
    id: "phase-1",
    phase: "Phase 1",
    title: "영상 근거 수집과 개별 초안",
    summary:
      "영상 타임스탬프를 인용해 근거로 삼고, 주장·근거·반론·토론 질문을 갖춘 구조화된 초안을 작성합니다.",
  },
  {
    id: "phase-2",
    phase: "Phase 2",
    title: "동료 글 읽기와 사전 평가",
    summary:
      "초안 제출 전에는 동료 글이 비공개입니다. 할당된 동료 글 2건을 구조화된 형식으로 평가해야 토론방에 입장합니다.",
  },
  {
    id: "phase-3",
    phase: "Phase 3",
    title: "소그룹 토론",
    summary:
      "3~4인 그룹에서 조원별 주장 차이를 먼저 확인하고, 태그를 붙인 글로 토론한 뒤 공동 정리판을 작성합니다.",
  },
  {
    id: "phase-4",
    phase: "Phase 4",
    title: "수정 글쓰기",
    summary:
      "토론 전 원본은 읽기 전용으로 보존됩니다. 변경 이유를 기록하며 수정본을 작성하고 버전으로 남깁니다.",
  },
  {
    id: "phase-5",
    phase: "Phase 5",
    title: "교수자 첨삭과 평가",
    summary:
      "원본·수정본 2열 비교 화면에서 동료평가·토론 로그·공동 정리판을 보조 패널로 열람하며 첨삭합니다.",
  },
  {
    id: "phase-6",
    phase: "Phase 6",
    title: "운영 대시보드와 분석",
    summary:
      "미제출·미할당·인원 부족 같은 운영 병목을 먼저 보여주고, 교육 지표는 표본 검수를 전제로 참고용으로 다룹니다.",
  },
];

interface StateLevel {
  id: string;
  level: string;
  meaning: string;
}

const stateLevels: StateLevel[] = [
  { id: "personal", level: "개인 상태", meaning: "각 학습자가 어느 단계에 있는가" },
  { id: "group", level: "그룹 상태", meaning: "토론을 시작할 최소 인원이 준비됐는가" },
  { id: "activity", level: "활동 상태", meaning: "제출·평가·토론·수정 기간 중 어디인가" },
];

export const metadata = {
  title: "토론-글쓰기 Feature | tubeLearn 4B",
};

export default function DiscussWriteHubPage() {
  return (
    <main className="dw-hub">
      <Link href="/" className="dw-back">
        ← 버전 허브로 돌아가기
      </Link>

      <p className="dw-eyebrow">Feature — 기능 프로토타입</p>
      <h1>토론-글쓰기 (discuss-write)</h1>
      <p className="dw-lede">
        이 화면은 discuss-write 상태 머신을 기준으로 draft/review/discussion/revise/grade/dashboard
        6개 화면이 실제로 어떻게 맞물리는지 보여줍니다. 이 기능을 왜 만들었는지, 어떤 영상에서
        출발했는지는{" "}
        <Link href="/">버전 허브</Link>의 Feature 섹션에서 설명합니다.
      </p>

      {/* <section className="dw-section">
        <h2>로드맵 — Phase 0~6</h2>
        <ol className="dw-roadmap">
          {roadmap.map((p) => (
            <li key={p.id} className="dw-roadmap-item">
              <span className="dw-roadmap-phase">{p.phase}</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
            </li>
          ))}
        </ol>
      </section> */}

      <section className="dw-section">
        <h2>상태 머신 — 3수준 분리</h2>
        <p className="dw-section-desc">
          UI 순서보다 운영 상태 머신을 먼저 정의합니다. 세 수준의 상태가
          충돌하지 않도록 분리해서 관리합니다.
        </p>
        <ul className="dw-state-levels">
          {stateLevels.map((s) => (
            <li key={s.id}>
              <span className="dw-state-level">{s.level}</span>
              <span className="dw-state-meaning">{s.meaning}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="dw-section">
        <h2>화면 목록</h2>
        <p className="dw-section-desc">
          카드마다 &ldquo;어떤 의도·방식으로 만들었나요&rdquo;를 펼치면 설계
          근거를 바로 읽을 수 있습니다.
        </p>
        <DwScreenAccordionList />
      </section>

      <section className="dw-section dw-docs-note">
        <h2>계획 문서</h2>
        <p>
          운영 원칙, 예외 정책, Moodle 구현 전략(Track A/B), 미확정 전제까지
          전체 설계 근거는{" "}
          <code>docs/feature_discusswrite_plan.md</code>에 정리되어 있습니다.
        </p>
      </section>
    </main>
  );
}
