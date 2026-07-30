"use client";

import Link from "next/link";
import type { DiscussionTag } from "@/data/discussWrite";
import { DISCUSSION_TAG_LABEL } from "@/data/discussWrite";

/* discuss-write v2 — v1(components/feature/discuss-write.tsx)의 카드형/트위터풍 재해석.
   범위·근거: docs/feature_discusswrite_discussion_v2_exploration.md §3.1 B(플로우 전체) × §3.2 ①(시각 문법만).
   props 형태는 v1과 최대한 맞추되, 렌더 마크업만 카드형으로 바꾼다. v1 파일은 건드리지 않는다. */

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
  draft: "/feature/discuss-write-v2/draft",
  review: "/feature/discuss-write-v2/review",
  discussion: "/feature/discuss-write-v2/discussion",
  revise: "/feature/discuss-write-v2/revise",
};

/* ---------- 설계 의도 툴팁 — 아래 기능 컴포넌트마다 "왜 이렇게 만들었는지"를 hover/focus로 보여준다.
   순수하게 마우스·시각 사용자를 위한 보조 설명이다 — 말풍선은 aria-hidden으로 접근성 트리에서 제외한다.
   래퍼에 aria-label을 달지 않는 이유: DwxAvatar처럼 다른 버튼(dwx-claim-card 등) 안에 중첩되는
   컴포넌트가 있는데, 거기에 aria-label을 붙이면 스크린리더가 부모 버튼 이름을 이 설명 텍스트로
   덮어써 버린다(실제로 겪은 버그). 화면에 이미 보이는 텍스트(이름·본문 등)가 스크린리더 사용자에게는
   충분한 정보다.
   interactive={false}(기본)면 hover에만 반응한다(버튼/링크 등 이미 포커스 가능한 자식이 있을 때 사용 —
   :focus-within이 그 자식의 포커스를 그대로 물려받는다). interactive={true}면 래퍼 자체도 tabIndex를 갖는다
   (자식이 순수 표시용이라 그 자체로는 키보드로 포커스할 수 없는 경우, 시각 사용자의 키보드 탐색용). */

export function DwxTip({
  text,
  children,
  block,
  interactive = false,
}: {
  text: string;
  children: React.ReactNode;
  block?: boolean;
  interactive?: boolean;
}) {
  return (
    <span className={`dwx-tip${block ? " dwx-tip-block" : ""}`} tabIndex={interactive ? 0 : undefined}>
      {children}
      <span className="dwx-tip-bubble" aria-hidden="true">
        {text}
      </span>
    </span>
  );
}

/* ---------- 아바타 — v2에서 처음 도입하는 정체성 노출 요소.
   exploration.md §2.1: "아바타는 축1(시각)처럼 보이지만 축2급 사회적 현저성 리스크를 만들 수 있다."
   따라서 새 데이터 필드 없이 기존 name만으로 이니셜을 만들고, 참여 신호(좋아요 수 등)는 절대 붙이지 않는다. */

const AVATAR_TONES = ["a", "b", "c", "d", "e", "f"] as const;

function avatarTone(seed: string) {
  const code = seed.charCodeAt(0) + seed.charCodeAt(seed.length - 1);
  return AVATAR_TONES[code % AVATAR_TONES.length];
}

export function DwxAvatar({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  const initial = name.trim().charAt(0) || "?";
  return (
    <DwxTip text="이름 이니셜로 만든 아바타입니다 — 프로필 사진·좋아요·팔로워 같은 참여 신호는 붙이지 않았습니다. v2에서 처음 도입한 정체성 노출 요소입니다.">
      <span className={`dwx-avatar dwx-avatar-${size} dwx-avatar-${avatarTone(name)}`} aria-hidden>
        {initial}
      </span>
    </DwxTip>
  );
}

/* ---------- (1) 단계 스테퍼 — 세그먼트 탭 형태 ---------- */

export type StepState = "done" | "current" | "locked";

export function DwxStepper({
  current,
  states,
  trailing,
}: {
  current: FlowStepKey;
  states: Record<FlowStepKey, StepState>;
  trailing?: React.ReactNode;
}) {
  return (
    <DwxTip
      text="학습 흐름 5단계 스테퍼입니다 — 이전 단계를 완료해야 다음 단계 잠금이 풀립니다. 순서를 건너뛸 수 없다는 원칙은 v1과 동일합니다."
      block
      interactive
    >
      <div className="dwx-stepper-row">
        <ol className="dwx-stepper">
          {FLOW_STEP_ORDER.map((key) => {
            const state = states[key];
            const label = FLOW_STEP_LABEL[key];
            const href = FLOW_STEP_HREF[key];
            const mark = state === "done" ? "✓" : state === "current" ? "●" : "🔒";
            const content = (
              <>
                <span className="dwx-step-mark" aria-hidden>
                  {mark}
                </span>
                <span className="dwx-step-label">{label}</span>
              </>
            );
            return (
              <li key={key} className={`dwx-step dwx-step-${state}${key === current ? " dwx-step-active" : ""}`}>
                {state === "locked" || !href ? (
                  <span className="dwx-step-inner" title={state === "locked" ? "이전 단계를 완료하면 열립니다" : undefined}>
                    {content}
                  </span>
                ) : (
                  <Link href={href} className="dwx-step-inner">
                    {content}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
        {trailing && <div className="dwx-stepper-trailing">{trailing}</div>}
      </div>
    </DwxTip>
  );
}

/* ---------- (2) 게이트 카드 ---------- */

export function DwxGateBanner({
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
    <DwxTip
      text="입장 조건을 다 채우기 전에는 화면 내용 대신 이 게이트만 보여줍니다 — '아직 못 들어옴' 상태를 감추지 않고 1급 화면으로 다룹니다."
      block
      interactive
    >
      <div className="dwx-card dwx-gate">
        <p className="dwx-gate-title">
          <span aria-hidden>{"🔒"}</span> {title}
        </p>
        <p className="dwx-gate-subtitle">입장 조건</p>
        <ul className="dwx-gate-conditions">
          {conditions.map((c) => (
            <li key={c.label} className={c.done ? "done" : "pending"}>
              <span className="dwx-gate-mark" aria-hidden>
                {c.done ? "✓" : "○"}
              </span>
              <span className="dwx-gate-label">{c.label}</span>
              {c.detail && <span className="dwx-gate-detail">{c.detail}</span>}
            </li>
          ))}
        </ul>
        <Link href={ctaHref} className="dwx-cta">
          {ctaLabel} →
        </Link>
      </div>
    </DwxTip>
  );
}

/* ---------- (3) 상태 배지 3종 ---------- */

export function DwxStateBadge({
  kind,
  label,
  tone,
}: {
  kind: "personal" | "group" | "activity";
  label: string;
  tone: "teal" | "amber" | "gray";
}) {
  return (
    <DwxTip text="그룹/개인/활동 상태를 배지로 항상 보여줘, 지금 무엇이 진행 중인지 화면을 뒤지지 않아도 바로 알 수 있게 합니다.">
      <span className={`dwx-badge dwx-badge-${kind} dwx-badge-${tone}`}>{label}</span>
    </DwxTip>
  );
}

/* ---------- (4) 예외 카드 ---------- */

export function DwxExceptionCard({
  kind,
  note,
  children,
}: {
  kind: "missing" | "late";
  note: string;
  children: React.ReactNode;
}) {
  return (
    <DwxTip
      text="정상 흐름을 벗어난 예외 상황(미제출·대체 배정 등)을 일반 카드와 구분되는 스타일로 눈에 띄게 표시합니다."
      block
      interactive
    >
      <div className={`dwx-card dwx-exception dwx-exception-${kind}`}>
        <p className="dwx-exception-note">{note}</p>
        {children}
      </div>
    </DwxTip>
  );
}

export function DwxWarningBanner({ children }: { children: React.ReactNode }) {
  return (
    <DwxTip
      text="마감 임박·인원 부족처럼 지금 주의가 필요한 상태를 본문보다 먼저, 항상 같은 자리에 보여줍니다."
      block
      interactive
    >
      <div className="dwx-card dwx-warning-banner">{children}</div>
    </DwxTip>
  );
}

/* ---------- (5) 버전 칩 ---------- */

export function DwxVersionChip({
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
  const cls = `dwx-version-chip${readonly ? " readonly" : ""}${active ? " active" : ""}`;
  const inner = (
    <>
      {readonly && <span aria-hidden>{"🔒"}</span>} V{version}
    </>
  );
  const tip =
    "V1(원본)은 항상 읽기 전용으로 잠기고, 지금 작성 중인 버전만 활성화됩니다 — 토론 전 원래 주장을 그대로 보존하기 위한 장치입니다.";
  if (!onClick) {
    return (
      <DwxTip text={tip} interactive>
        <span className={cls}>{inner}</span>
      </DwxTip>
    );
  }
  return (
    <DwxTip text={tip}>
      <button type="button" className={cls} onClick={onClick}>
        {inner}
      </button>
    </DwxTip>
  );
}

/* ---------- 해시태그형 태그 칩 ---------- */

const TAG_TONE_CLASS: Record<DiscussionTag, string> = {
  claim: "dwx-tag-claim",
  evidence: "dwx-tag-evidence",
  question: "dwx-tag-question",
  counterexample: "dwx-tag-counterexample",
  summary: "dwx-tag-summary",
  position_change: "dwx-tag-position",
};

export function DwxTagChip({
  tag,
  selected,
  onClick,
}: {
  tag: DiscussionTag;
  selected?: boolean;
  onClick?: () => void;
}) {
  const cls = `dwx-tag-chip ${TAG_TONE_CLASS[tag]}${selected ? " selected" : ""}`;
  const label = `#${DISCUSSION_TAG_LABEL[tag]}`;
  const tip = "토론 태그를 해시태그처럼 표현했습니다 — v1과 같은 6종 분류 태그이며, 좋아요 같은 참여 메커닉이 아닙니다.";
  if (!onClick) {
    return (
      <DwxTip text={tip}>
        <span className={cls}>{label}</span>
      </DwxTip>
    );
  }
  return (
    <DwxTip text={tip}>
      <button type="button" className={cls} onClick={onClick} aria-pressed={selected}>
        {label}
      </button>
    </DwxTip>
  );
}

/* ---------- (6) 체크리스트 게이트 ---------- */

export function DwxChecklistGate({
  items,
  note,
}: {
  items: { label: string; done: boolean }[];
  note?: string;
}) {
  return (
    <DwxTip
      text="다음 단계로 가기 위한 완료 조건을 항상 보여줘, 몇 개가 남았는지 스스로 확인할 수 있게 합니다."
      block
      interactive
    >
      <div className="dwx-card dwx-checklist">
        <ul>
          {items.map((item) => (
            <li key={item.label} className={item.done ? "done" : "pending"}>
              <span aria-hidden>{item.done ? "✓" : "○"}</span> {item.label}
            </li>
          ))}
        </ul>
        {note && <p className="dwx-checklist-note">{note}</p>}
      </div>
    </DwxTip>
  );
}

/* ---------- (7) 데모 상태 토글 ---------- */

export function DwxDemoToggle({
  presets,
  current,
  onChange,
}: {
  presets: { key: string; label: string }[];
  current: string;
  onChange: (key: string) => void;
}) {
  return (
    <DwxTip text="실제 UI 버전을 바꾸는 토글이 아니라, 같은 화면에서 다른 목데이터 시나리오(정상/예외 등)를 미리보기 위한 데모 전용 컨트롤입니다.">
      <div className="dwx-demo-toggle" role="tablist" aria-label="데모 상태 전환">
        <span className="dwx-demo-toggle-label">데모</span>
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
    </DwxTip>
  );
}

/* ---------- 공용 헤더 바 (뒤로가기) ---------- */

export function DwxBackLink({ href = "/feature/discuss-write-v2" }: { href?: string }) {
  return (
    <Link href={href} className="dwx-back-link">
      ← v2 허브로 돌아가기
    </Link>
  );
}
