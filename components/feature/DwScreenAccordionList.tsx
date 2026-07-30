"use client";

import { useState } from "react";
import Link from "next/link";

/* 화면 목록 아코디언 — 각 카드의 "의도와 방식"은 docs/feature_discusswrite_plan.md §10.1~10.6 요약 */

interface ScreenEntry {
  id: string;
  name: string;
  phase: string;
  href?: string;
  description: string;
  intent: string;
  approach: string;
}

const screens: ScreenEntry[] = [
  {
    id: "draft",
    name: "영상 근거 + 초안",
    phase: "Phase 1",
    href: "/feature/discuss-write/draft",
    description: "2-pane 영상/메모 화면, 타임스탬프 인용, 구조화 초안 게이팅",
    intent:
      "영상을 근거 없이 스쳐 지나가지 않고, 시점을 인용해 자기 주장에 연결하도록 만드는 것이 목적입니다.",
    approach:
      "좌 영상·우 작성 2-pane 구조로 인용과 초안을 같은 화면에 둡니다. 제출은 글자 수가 아니라 주장·근거·반론·질문 5개 필수 조건으로 게이팅하고, 마감 임박·지각 제출은 별도 프리셋으로 보여줍니다.",
  },
  {
    id: "review",
    name: "동료평가",
    phase: "Phase 2",
    href: "/feature/discuss-write/review",
    description: "할당된 동료 글 2건 평가, 익명 토글, 토론방 입장 게이트",
    intent: "형식적인 댓글이 아니라 판단 이유가 담긴 평가를 남기게 하고, 토론 전 입장을 편승 없이 세우게 합니다.",
    approach:
      "점수 입력란 없이 5개 서술형 필드만 두어 '이유 없는 평가'를 구조적으로 막습니다. 초안을 제출해야만 동료 글이 열리고, 평가 2건을 완료해야 토론방 입장 CTA가 활성화됩니다.",
  },
  {
    id: "discussion",
    name: "소그룹 토론",
    phase: "Phase 3",
    href: "/feature/discuss-write/discussion",
    description: "조원 주장 비교, 태그 선택형 글쓰기, 공동 정리판",
    intent: "막연한 의견 교환이 아니라 조원 간 주장 차이를 출발점으로 삼는 토론을 유도합니다.",
    approach:
      "상단에 조원별 핵심 주장을 나란히 띄우고, 글쓰기에는 태그를 선택형으로 붙입니다(강제하면 자연스러운 상호작용이 깨지기 때문). 합의·미합의를 기록하는 공동 정리판이 Phase 4의 입력 자료가 됩니다.",
  },
  {
    id: "revise",
    name: "수정 글쓰기",
    phase: "Phase 4",
    href: "/feature/discuss-write/revise",
    description: "Before/After 비교, 변경 근거 기록, 버전 타임라인",
    intent: "입장을 바꾸는 것 자체가 아니라, '왜 바뀌었는지'를 남기는 것을 학습 기록으로 삼습니다.",
    approach:
      "토론 전 원본(V1)은 읽기 전용으로 보존하고 옆에서 수정본(V2)을 작성합니다. 제출 전 변경 근거 5필드와 이유 분류를 반드시 기록하게 해, 수정이 근거 기반이었는지 드러나게 합니다.",
  },
  {
    id: "grade",
    name: "교수자 첨삭",
    phase: "Phase 5",
    href: "/feature/discuss-write/grade",
    description: "원본/수정본 2열 + 보조 패널, 평가 비중 입력",
    intent: "토론 맥락을 참고하되, 입장을 바꿨다는 사실 자체에 가산점을 주지 않는 평가를 설계합니다.",
    approach:
      "3열 고정 대신 2열 비교 + 오버레이 보조 패널(동료평가·토론 로그·정리판)로 화면 밀도를 낮췄습니다. 토론 로그의 글을 클릭하면 피드백 코멘트에 인용되어, 첨삭이 실제 토론 근거에 기반하도록 돕습니다.",
  },
  {
    id: "dashboard",
    name: "운영 대시보드",
    phase: "Phase 6",
    href: "/feature/discuss-write/dashboard",
    description: "운영 병목 지표 우선, 교육 지표는 참고 영역",
    intent: "이 활동은 운영 실패(미제출·인원 부족)로 쉽게 무너지므로, 교육적 해석보다 운영 병목을 먼저 보여줍니다.",
    approach:
      "병목 지표 7종은 목데이터에서 파생 계산해 화면 간 숫자가 어긋나지 않게 했습니다. 교육 지표는 기본 접힘 + '표본 검수 전' 라벨을 고정해, 반례 태그 수 같은 값을 곧바로 품질로 해석하지 않도록 위계를 낮췄습니다.",
  },
];

export function DwScreenAccordionList() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <ul className="dw-screen-grid">
      {screens.map((s) => {
        const open = openId === s.id;
        return (
          <li key={s.id}>
            <div className={`dw-screen-card${s.href ? "" : " disabled"}`}>
              {!s.href && (
                <span className="dw-screen-status">준비중</span>
              )}
              <span className="dw-screen-phase">{s.phase}</span>
              <h3>{s.name}</h3>
              <p>{s.description}</p>

              <button
                type="button"
                className="dw-rationale-toggle"
                aria-expanded={open}
                onClick={() => setOpenId(open ? null : s.id)}
              >
                {open ? "▲ 설계 의도 접기" : "▾ 어떤 의도·방식으로 만들었나요"}
              </button>

              {open && (
                <div className="dw-rationale-body">
                  <p>
                    <strong>의도</strong> — {s.intent}
                  </p>
                  <p>
                    <strong>방식</strong> — {s.approach}
                  </p>
                </div>
              )}

              {s.href && (
                <Link href={s.href} className="dw-screen-open-link">
                  화면 열기 →
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
