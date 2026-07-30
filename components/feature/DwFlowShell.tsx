"use client";

import { usePathname } from "next/navigation";
import {
  DwBackLink,
  DwStateBadge,
  DwStepper,
  FLOW_STEP_ORDER,
  type FlowStepKey,
  type StepState,
} from "@/components/feature/discuss-write";

const PATH_STEP: Record<string, FlowStepKey> = {
  "/feature/discuss-write/draft": "draft",
  "/feature/discuss-write/review": "review",
  "/feature/discuss-write/discussion": "discussion",
  "/feature/discuss-write/revise": "revise",
};

const ACTIVITY_LABEL: Record<FlowStepKey, string> = {
  draft: "초안 제출 기간 D-2",
  review: "동료평가 기간 D-3",
  discussion: "토론 기간 진행 중",
  revise: "수정 제출 기간 D-1",
  feedback: "",
};

export function DwFlowShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const current = PATH_STEP[pathname ?? ""] ?? "draft";
  const currentIndex = FLOW_STEP_ORDER.indexOf(current);

  const states = {} as Record<FlowStepKey, StepState>;
  FLOW_STEP_ORDER.forEach((key, i) => {
    states[key] = i < currentIndex ? "done" : i === currentIndex ? "current" : "locked";
  });
  states.feedback = "locked"; // 피드백 열람 화면은 아직 없음

  return (
    <div className="dw-shell">
      <div className="dw-shell-topbar">
        <DwBackLink />
      </div>
      <DwStepper
        current={current}
        states={states}
        trailing={<DwStateBadge kind="activity" label={ACTIVITY_LABEL[current]} tone="teal" />}
      />
      {children}
    </div>
  );
}
