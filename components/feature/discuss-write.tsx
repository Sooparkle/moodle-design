"use client";

import Link from "next/link";
import type { DiscussionTag } from "@/data/discussWrite";
import { DISCUSSION_TAG_LABEL } from "@/data/discussWrite";

/* 공통 어휘 근거: docs/feature_discusswrite_plan.md §10.0, §11.2 */

export type FlowStepKey = "draft" | "review" | "discussion" | "revise" | "feedback";

export const FLOW_STEP_ORDER: FlowStepKey[] = [
  "draft",
  "review",
  "discussion",
  "revise",
  "feedback",
];

export const FLOW_STEP_LABEL: Record<FlowStepKey, string> = {
  draft: "1. 초안",
  review: "2. 동료평가",
  discussion: "3. 토론",
  revise: "4. 수정",
  feedback: "5. 피드백",
};

export const FLOW_STEP_HREF: Partial<Record<FlowStepKey, string>> = {
  draft: "/feature/discuss-write/draft",
  review: "/feature/discuss-write/review",
  discussion: "/feature/discuss-write/discussion",
  revise: "/feature/discuss-write/revise",
};

/* ---------- (1) 단계 스테퍼 ---------- */

export type StepState = "done" | "current" | "locked";

export function DwStepper({
  current,
  states,
  trailing,
}: {
  current: FlowStepKey;
  states: Record<FlowStepKey, StepState>;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="dw-stepper-row">
      <ol className="dw-stepper">
        {FLOW_STEP_ORDER.map((key) => {
          const state = states[key];
          const label = FLOW_STEP_LABEL[key];
          const href = FLOW_STEP_HREF[key];
          const mark = state === "done" ? "●" : state === "current" ? "◉" : "🔒";
          const content = (
            <>
              <span className="dw-step-mark" aria-hidden>
                {mark}
              </span>
              <span className="dw-step-label">{label}</span>
            </>
          );
          return (
            <li key={key} className={`dw-step dw-step-${state}${key === current ? " dw-step-active" : ""}`}>
              {state === "locked" || !href ? (
                <span className="dw-step-inner" title={state === "locked" ? "이전 단계를 완료하면 열립니다" : undefined}>
                  {content}
                </span>
              ) : (
                <Link href={href} className="dw-step-inner">
                  {content}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
      {trailing && <div className="dw-stepper-trailing">{trailing}</div>}
    </div>
  );
}

/* ---------- (2) 게이트 배너 ---------- */

export function DwGateBanner({
  title,
  conditions,
  ctaLabel,
  ctaHref,
}: {
  title: string;
  conditions: { label: string; done: boolean; detail?: string }[];
  ctaLabel: string;
  ctaHref: string;
}) {
  return (
    <div className="dw-gate">
      <div className="dw-gate-banner">
        <p className="dw-gate-title">
          <span aria-hidden>{"🔒"}</span> {title}
        </p>
        <p className="dw-gate-subtitle">입장 조건</p>
        <ul className="dw-gate-conditions">
          {conditions.map((c) => (
            <li key={c.label} className={c.done ? "done" : "pending"}>
              <span className="dw-gate-mark" aria-hidden>
                {c.done ? "✓" : "○"}
              </span>
              <span className="dw-gate-label">{c.label}</span>
              {c.detail && <span className="dw-gate-detail">{c.detail}</span>}
            </li>
          ))}
        </ul>
        <Link href={ctaHref} className="dw-gate-cta">
          {ctaLabel} →
        </Link>
      </div>
      <div className="dw-gate-skeleton" aria-hidden>
        <div className="dw-skeleton-line" />
        <div className="dw-skeleton-line short" />
        <div className="dw-skeleton-line" />
      </div>
    </div>
  );
}

/* ---------- (3) 상태 배지 3종 ---------- */

export function DwStateBadge({
  kind,
  label,
  tone,
}: {
  kind: "personal" | "group" | "activity";
  label: string;
  tone: "teal" | "amber" | "gray";
}) {
  return <span className={`dw-badge dw-badge-${kind} dw-badge-${tone}`}>{label}</span>;
}

/* ---------- (4) 예외 카드 래퍼 ---------- */

export function DwExceptionCard({
  kind,
  note,
  children,
}: {
  kind: "missing" | "late";
  note: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`dw-exception dw-exception-${kind}`}>
      <p className="dw-exception-note">{note}</p>
      {children}
    </div>
  );
}

export function DwWarningBanner({ children }: { children: React.ReactNode }) {
  return <div className="dw-warning-banner">{children}</div>;
}

/* ---------- (5) 버전 칩 ---------- */

export function DwVersionChip({
  version,
  readonly,
  active,
  onClick,
}: {
  version: 1 | 2 | 3;
  readonly?: boolean;
  active?: boolean;
  onClick?: () => void;
}) {
  const cls = `dw-version-chip${readonly ? " readonly" : ""}${active ? " active" : ""}`;
  const inner = (
    <>
      {readonly && <span aria-hidden>{"🔒"}</span>} V{version}
    </>
  );
  if (!onClick) {
    return <span className={cls}>{inner}</span>;
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {inner}
    </button>
  );
}

/* ---------- 태그 칩 ---------- */

const TAG_TONE_CLASS: Record<DiscussionTag, string> = {
  claim: "dw-tag-claim",
  evidence: "dw-tag-evidence",
  question: "dw-tag-question",
  counterexample: "dw-tag-counterexample",
  summary: "dw-tag-summary",
  position_change: "dw-tag-position",
};

export function DwTagChip({
  tag,
  selected,
  onClick,
}: {
  tag: DiscussionTag;
  selected?: boolean;
  onClick?: () => void;
}) {
  const cls = `dw-tag-chip ${TAG_TONE_CLASS[tag]}${selected ? " selected" : ""}`;
  const label = `[${DISCUSSION_TAG_LABEL[tag]}]`;
  if (!onClick) {
    return <span className={cls}>{label}</span>;
  }
  return (
    <button type="button" className={cls} onClick={onClick} aria-pressed={selected}>
      {label}
    </button>
  );
}

/* ---------- (6) 체크리스트 게이트 ---------- */

export function DwChecklistGate({
  items,
  note,
}: {
  items: { label: string; done: boolean }[];
  note?: string;
}) {
  return (
    <div className="dw-checklist">
      <ul>
        {items.map((item) => (
          <li key={item.label} className={item.done ? "done" : "pending"}>
            <span aria-hidden>{item.done ? "✓" : "○"}</span> {item.label}
          </li>
        ))}
      </ul>
      {note && <p className="dw-checklist-note">{note}</p>}
    </div>
  );
}

/* ---------- (7) 데모 상태 토글 ---------- */

export function DwDemoToggle({
  presets,
  current,
  onChange,
}: {
  presets: { key: string; label: string }[];
  current: string;
  onChange: (key: string) => void;
}) {
  return (
    <div className="dw-demo-toggle" role="tablist" aria-label="데모 상태 전환">
      <span className="dw-demo-toggle-label">데모</span>
      {presets.map((p) => (
        <button
          key={p.key}
          type="button"
          role="tab"
          aria-selected={current === p.key}
          className={current === p.key ? "active" : ""}
          onClick={() => onChange(p.key)}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- 공용 헤더 바 (뒤로가기 + 제목 슬롯) ---------- */

export function DwBackLink({ href = "/feature/discuss-write" }: { href?: string }) {
  return (
    <Link href={href} className="dw-back-link">
      ← 허브로 돌아가기
    </Link>
  );
}
