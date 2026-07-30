"use client";

import { usePathname } from "next/navigation";
import {
  DwxBackLink,
  DwxStateBadge,
  DwxStepper,
  DwxTip,
  FLOW_STEP_ORDER,
  type FlowStepKey,
  type StepState,
} from "@/components/feature-v2/discuss-write-v2";

const PATH_STEP: Record<string, FlowStepKey> = {
  "/feature/discuss-write-v2/draft": "draft",
  "/feature/discuss-write-v2/review": "review",
  "/feature/discuss-write-v2/discussion": "discussion",
  "/feature/discuss-write-v2/revise": "revise",
};

const ACTIVITY_LABEL: Record<FlowStepKey, string> = {
  draft: "초안 제출 기간 D-2",
  review: "동료평가 기간 D-3",
  discussion: "토론 기간 진행 중",
  revise: "수정 제출 기간 D-1",
  feedback: "",
};

export function DwFlowShellV2({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const current = PATH_STEP[pathname ?? ""] ?? "draft";
  const currentIndex = FLOW_STEP_ORDER.indexOf(current);

  const states = {} as Record<FlowStepKey, StepState>;
  FLOW_STEP_ORDER.forEach((key, i) => {
    states[key] = i < currentIndex ? "done" : i === currentIndex ? "current" : "locked";
  });
  states.feedback = "locked";

  return (
    <div className="dwx-shell">
      <div className="dwx-shell-topbar">
        <DwxBackLink />
        <DwxTip
          text="이 화면은 discuss-write v1을 카드형/트위터풍 시각 문법으로 재해석했습니다. 데이터·게이팅·평가 로직은 v1과 완전히 동일하고, 좋아요 같은 참여 메커닉은 도입하지 않았습니다."
          interactive
        >
          <span className="dwx-shell-version-tag">v2 · 카드형 재해석</span>
        </DwxTip>
      </div>
      <DwxStepper
        current={current}
        states={states}
        trailing={<DwxStateBadge kind="activity" label={ACTIVITY_LABEL[current]} tone="teal" />}
      />
      {children}
    </div>
  );
}
