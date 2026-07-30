import Link from "next/link";
import { DwxTip } from "@/components/feature-v2/discuss-write-v2";
import "@/styles/feature-v2/discuss-write-v2.css";

interface ScreenLink {
  id: string;
  name: string;
  phase: string;
  href: string;
  description: string;
}

const screens: ScreenLink[] = [
  {
    id: "draft",
    name: "영상 근거 + 초안",
    phase: "Phase 1",
    href: "/feature/discuss-write-v2/draft",
    description: "타임스탬프 인용 카드 + 카드형 작성 폼",
  },
  {
    id: "review",
    name: "동료평가",
    phase: "Phase 2",
    href: "/feature/discuss-write-v2/review",
    description: "동료 글 카드 + 익명 토글 + 평가 카드",
  },
  {
    id: "discussion",
    name: "소그룹 토론",
    phase: "Phase 3",
    href: "/feature/discuss-write-v2/discussion",
    description: "타임라인형 스레드 카드 + 해시태그 컴포저",
  },
  {
    id: "revise",
    name: "수정 글쓰기",
    phase: "Phase 4",
    href: "/feature/discuss-write-v2/revise",
    description: "원본/수정본 카드 비교 + 변경 근거 카드",
  },
];

export const metadata = {
  title: "토론-글쓰기 v2 — 카드형 재해석 | tubeLearn 4B",
};

export default function DiscussWriteV2HubPage() {
  return (
    <main className="dwx-hub">
      <Link href="/" className="dwx-back">
        ← 버전 허브로 돌아가기
      </Link>

      <DwxTip
        text="이 트랙 전체의 목적입니다 — v1의 데이터·게이팅·평가 로직은 그대로 두고, 카드 헤더·해시태그 같은 시각 문법만 트위터풍으로 재해석했습니다."
        block
        interactive
      >
        <p className="dwx-eyebrow">Feature v2 — 카드형/트위터풍 재해석</p>
      </DwxTip>
      <h1>토론-글쓰기 v2</h1>
      <p className="dwx-lede">
        <Link href="/feature/discuss-write">기존 토론-글쓰기(v1)</Link>의 학습자 플로우 4개
        화면(초안 · 동료평가 · 토론 · 수정)을 카드 헤더·인라인 컴포저 같은 카드형/트위터풍
        시각 문법으로 다시 그린 트랙입니다. 데이터·게이팅·평가 로직은 v1과 완전히 동일하며,
        시각적 표현만 바뀌었습니다. 좋아요·팔로우 같은 참여 메커닉은 도입하지 않았습니다 —
        근거는{" "}
        <code>docs/feature_discusswrite_discussion_v2_exploration.md</code>에 정리되어 있습니다.
      </p>
      <p className="dwx-lede dwx-lede-note">
        교수자 첨삭·운영 대시보드 화면은 이 트랙에 포함되지 않습니다(운영자 화면은 재해석 범위
        밖 — v1 화면을 그대로 사용합니다).
      </p>

      <ul className="dwx-hub-grid">
        {screens.map((s) => (
          <li key={s.id}>
            <Link href={s.href} className="dwx-hub-card">
              <span className="dwx-hub-card-phase">{s.phase}</span>
              <h2>{s.name}</h2>
              <p>{s.description}</p>
              <span className="dwx-cta-inline">화면 열기 →</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
