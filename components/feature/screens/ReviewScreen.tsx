"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  DwDemoToggle,
  DwExceptionCard,
  DwGateBanner,
} from "@/components/feature/discuss-write";
import { draftPosts, learners, peerReviews, type PeerReview } from "@/data/discussWrite";

/* 화면 설계 근거: docs/feature_discusswrite_plan.md §10.2 */

type DemoPreset = "progress" | "gated" | "substitute";

const PRESETS: { key: DemoPreset; label: string }[] = [
  { key: "progress", label: "평가 1/2 진행" },
  { key: "gated", label: "초안 미제출" },
  { key: "substitute", label: "대체 글 할당" },
];

const REVIEW_FIELDS: { key: keyof PeerReview; label: string }[] = [
  { key: "summary", label: "상대 주장을 내 말로 요약" },
  { key: "strongestEvidence", label: "가장 설득력 있는 근거" },
  { key: "weakLink", label: "근거와 주장이 연결되지 않는 부분" },
  { key: "missedCounterexample", label: "고려하지 않은 반례 또는 전제" },
  { key: "questionForDiscussion", label: "토론에서 묻고 싶은 질문" },
];

const targetA = draftPosts.find((d) => d.id === "draft-v1-L1")!;
const targetB = draftPosts.find((d) => d.id === "draft-v1-L2")!;
const targetSub = draftPosts.find((d) => d.id === "draft-v1-L6")!;
const authorA = learners.find((l) => l.id === targetA.learnerId)!;
const authorB = learners.find((l) => l.id === targetB.learnerId)!;

export function ReviewScreen() {
  const [preset, setPreset] = useState<DemoPreset>("progress");
  const [anonymous, setAnonymous] = useState(true);
  const [active, setActive] = useState<"A" | "B">("A");
  const [reviews, setReviews] = useState<Record<"A" | "B", PeerReview>>(() => ({
    A: { ...peerReviews.find((r) => r.id === "review-L3-on-L1")! },
    B: { ...peerReviews.find((r) => r.id === "review-L3-on-L2")! },
  }));

  const doneCount = (reviews.A.done ? 1 : 0) + (reviews.B.done ? 1 : 0);
  const activeTarget = active === "A" ? targetA : targetB;
  const activeAuthor = active === "A" ? authorA : authorB;
  const activeReview = reviews[active];

  function updateField(key: keyof PeerReview, value: string) {
    setReviews((prev) => ({ ...prev, [active]: { ...prev[active], [key]: value } }));
  }

  function submitReview() {
    setReviews((prev) => ({ ...prev, [active]: { ...prev[active], done: true } }));
  }

  const canSubmit = useMemo(
    () => REVIEW_FIELDS.every((f) => (activeReview[f.key] as string).trim().length > 0),
    [activeReview]
  );

  if (preset === "gated") {
    return (
      <div className="dw-review">
        <div className="dw-screen-header">
          <div>
            <p className="dw-eyebrow">Phase 2 · 동료평가</p>
            <h1>동료 글 읽기와 사전 평가</h1>
          </div>
          <DwDemoToggle presets={PRESETS} current={preset} onChange={(k) => setPreset(k as DemoPreset)} />
        </div>
        <DwGateBanner
          title="동료 글은 아직 열리지 않았습니다"
          conditions={[{ label: "자기 글을 먼저 제출해야 동료 글이 열립니다", done: false }]}
          ctaLabel="초안 작성하러 가기"
          ctaHref="/feature/discuss-write/draft"
        />
      </div>
    );
  }

  return (
    <div className="dw-review">
      <div className="dw-screen-header">
        <div>
          <p className="dw-eyebrow">Phase 2 · 동료평가</p>
          <h1>동료 글 읽기와 사전 평가</h1>
        </div>
        <DwDemoToggle presets={PRESETS} current={preset} onChange={(k) => setPreset(k as DemoPreset)} />
      </div>

      {preset === "substitute" && (
        <DwExceptionCard kind="missing" note="할당된 동료가 미제출하여 대체 글이 할당되었습니다.">
          <p className="dw-exception-detail">예비 학습자의 글로 평가를 진행합니다. 평가 결과는 정상 평가와 동일하게 반영됩니다.</p>
        </DwExceptionCard>
      )}

      <div className="dw-review-grid">
        <div className="dw-review-reader">
          <div className="dw-review-tabs" role="tablist">
            {preset === "substitute" ? (
              <button type="button" className="active" role="tab" aria-selected>
                대체 글
              </button>
            ) : (
              <>
                <button
                  type="button"
                  role="tab"
                  aria-selected={active === "A"}
                  className={active === "A" ? "active" : ""}
                  onClick={() => setActive("A")}
                >
                  동료 A {reviews.A.done ? "✓ 완료" : "◉ 평가 중"}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={active === "B"}
                  className={active === "B" ? "active" : ""}
                  onClick={() => setActive("B")}
                >
                  동료 B {reviews.B.done ? "✓ 완료" : "◉ 평가 중"}
                </button>
              </>
            )}
            <label className="dw-anonymous-switch">
              <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} />
              익명 {anonymous ? "ON" : "OFF"}
            </label>
          </div>

          {(() => {
            const post = preset === "substitute" ? targetSub : activeTarget;
            const author = preset === "substitute" ? "예비 학습자" : activeAuthor.name;
            const anonLabel = preset === "substitute" ? "대체 글" : active === "A" ? "동료 A" : "동료 B";
            return (
              <article className="dw-draft-reader">
                <h2>{anonymous ? `${anonLabel}의 초안` : `${author} 님의 초안 (${anonLabel})`}</h2>
                <dl>
                  <dt>핵심 주장</dt>
                  <dd>{post.claim}</dd>
                  <dt>
                    근거 1
                    {post.quotes[0] && <span className="dw-quote-chip">⏱{post.quotes[0].time}</span>}
                  </dt>
                  <dd>{post.evidence1}</dd>
                  <dt>근거 2</dt>
                  <dd>{post.evidence2}</dd>
                  <dt>예상 반론 또는 한계</dt>
                  <dd>{post.counterView}</dd>
                  <dt>토론 질문</dt>
                  <dd>{post.question}</dd>
                </dl>
              </article>
            );
          })()}
        </div>

        <div className="dw-review-form-panel">
          <h2>평가 작성 — {preset === "substitute" ? "대체 글" : active === "A" ? "동료 A" : "동료 B"}</h2>
          {REVIEW_FIELDS.map((f) => (
            <label key={f.key} className="dw-form-field">
              {f.label}
              <textarea
                placeholder="판단 이유를 함께 쓰세요"
                value={activeReview[f.key] as string}
                onChange={(e) => updateField(f.key, e.target.value)}
                disabled={preset === "substitute"}
              />
            </label>
          ))}
          {preset !== "substitute" && (
            <button type="button" className="dw-submit-btn" disabled={!canSubmit} onClick={submitReview}>
              평가 제출
            </button>
          )}
        </div>
      </div>

      {preset !== "substitute" && (
        <div className="dw-review-gate-widget">
          {doneCount >= 2 ? (
            <>
              <span>토론방까지: 초안 제출 ✓ · 평가 2/2 완료</span>
              <Link href="/feature/discuss-write/discussion" className="dw-gate-cta">
                토론방 입장 →
              </Link>
            </>
          ) : (
            <span>
              토론방까지: 초안 제출 ✓ · 평가 {doneCount}/2 완료 → {2 - doneCount}건 남음
            </span>
          )}
        </div>
      )}
    </div>
  );
}
