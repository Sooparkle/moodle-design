"use client";

import { useMemo, useState } from "react";
import { DwxAvatar, DwxDemoToggle, DwxGateBanner, DwxVersionChip } from "@/components/feature-v2/discuss-write-v2";
import { draftPosts, peerReviews, summaryBoards } from "@/data/discussWrite";

/* v1 대응 화면: components/feature/screens/ReviseScreen.tsx
   원본(V1) 읽기 전용 보존 + 변경 근거 기록 로직은 v1과 동일 — 카드형 시각 문법만 적용했다. */

type DemoPreset = "editing" | "gated" | "done";

const PRESETS: { key: DemoPreset; label: string }[] = [
  { key: "editing", label: "작성 중" },
  { key: "gated", label: "게이트 잠김" },
  { key: "done", label: "최종 제출 완료" },
];

const REASON_OPTIONS: { key: string; label: string; note: string }[] = [
  { key: "new_evidence", label: "새로운 근거 확인", note: "토론 중 제시된 새로운 근거를 반영했습니다." },
  { key: "counterexample", label: "반례 발견", note: "주장이 적용되지 않는 사례를 발견해 반영했습니다." },
  { key: "definition", label: "개념 정의 수정", note: "핵심 개념의 정의를 더 명확히 다듬었습니다." },
  { key: "narrowed", label: "주장 범위 축소", note: "원래 주장이 지나치게 넓었음을 인정하고 범위를 좁혔습니다." },
  { key: "reinforced", label: "주장 유지 · 근거 보강", note: "입장은 유지하되 근거를 보강했습니다." },
  { key: "reversed", label: "입장 전체 변경", note: "토론을 통해 입장 자체를 바꿨습니다." },
];

const v1 = draftPosts.find((d) => d.id === "draft-v1-L1")!;
const v2 = draftPosts.find((d) => d.id === "draft-v2-L1")!;
const received = peerReviews.filter((r) => r.targetPostId === "draft-v1-L1");
const summaryBoard = summaryBoards.find((s) => s.groupId === "G1")!;

export function ReviseScreenV2() {
  const [preset, setPreset] = useState<DemoPreset>("editing");
  const [mobileTab, setMobileTab] = useState<"v1" | "v2">("v2");
  const [refOpen, setRefOpen] = useState(false);
  const [refTab, setRefTab] = useState<"reviews" | "discussion" | "board">("reviews");
  const [rationale, setRationale] = useState({
    changedClaim: v2.claim,
    changedReason: "토론에서 해부학·언어처럼 암기가 선행 조건인 과목의 사례를 받아들였다.",
    incorporatedFeedback: "정하늘님의 '피드백 없는 반복'이 핵심 변수라는 의견을 근거에 추가했다.",
    keptClaim: "암기'만'으로 끝나는 설계가 이해를 방해한다는 핵심 주장은 유지했다.",
    remainingQuestion: "암기가 선행 조건인 과목에서 피드백 있는 반복을 어떻게 설계할지는 남은 질문이다.",
  });
  const [reasonType, setReasonType] = useState("narrowed");

  const canSubmit = useMemo(() => Object.values(rationale).every((v) => v.trim().length > 0), [rationale]);

  function updateRationale(key: keyof typeof rationale, value: string) {
    setRationale((prev) => ({ ...prev, [key]: value }));
  }

  if (preset === "gated") {
    return (
      <div className="dwx-revise">
        <div className="dwx-screen-header">
          <div>
            <p className="dwx-eyebrow">Phase 4 · 수정 글쓰기</p>
            <h1>수정 글쓰기</h1>
          </div>
          <DwxDemoToggle presets={PRESETS} current={preset} onChange={(k) => setPreset(k as DemoPreset)} />
        </div>
        <DwxGateBanner
          title="수정 단계는 아직 열리지 않았습니다"
          conditions={[{ label: "토론 요약이 게시되어야 수정 단계가 열립니다", done: false }]}
          ctaLabel="토론방으로 가기"
          ctaHref="/feature/discuss-write-v2/discussion"
        />
      </div>
    );
  }

  const readonly = preset === "done";

  return (
    <div className="dwx-revise">
      <div className="dwx-screen-header">
        <div>
          <p className="dwx-eyebrow">Phase 4 · 수정 글쓰기</p>
          <h1>수정 글쓰기</h1>
        </div>
        <DwxDemoToggle presets={PRESETS} current={preset} onChange={(k) => setPreset(k as DemoPreset)} />
      </div>

      <div className="dwx-version-timeline">
        <DwxVersionChip version={1} readonly />
        <span className="dwx-version-arrow">→</span>
        <DwxVersionChip version={2} active={!readonly} />
        <span className="dwx-version-arrow">→</span>
        <DwxVersionChip version={3} readonly />
        <span className="dwx-version-note">{readonly ? "교수 피드백 대기" : "V3(예정)"}</span>
      </div>

      <div className="dwx-mobile-segment">
        <button type="button" className={mobileTab === "v1" ? "active" : ""} onClick={() => setMobileTab("v1")}>
          원본 V1
        </button>
        <button type="button" className={mobileTab === "v2" ? "active" : ""} onClick={() => setMobileTab("v2")}>
          수정본 V2
        </button>
      </div>

      <div className="dwx-revise-compare" data-mobile-view={mobileTab}>
        <div className="dwx-card dwx-pane-v1 dwx-revise-pane readonly">
          <h2>
            <span aria-hidden>🔒</span> V1 · 토론 전 원본 <span className="dwx-readonly-note">읽기 전용</span>
          </h2>
          <dl>
            <dt>핵심 주장</dt>
            <dd>{v1.claim}</dd>
            <dt>근거 1 {v1.quotes[0] && <span className="dwx-quote-chip">⏱{v1.quotes[0].time}</span>}</dt>
            <dd>{v1.evidence1}</dd>
            <dt>근거 2</dt>
            <dd>{v1.evidence2}</dd>
            <dt>예상 반론 또는 한계</dt>
            <dd>{v1.counterView}</dd>
            <dt>토론 질문</dt>
            <dd>{v1.question}</dd>
          </dl>
        </div>

        <div className="dwx-card dwx-pane-v2 dwx-revise-pane">
          <div className="dwx-pane-v2-head">
            <DwxAvatar name="나" size="sm" />
            <h2>V2 · 수정본 {readonly ? "(제출 완료)" : "작성 중"}</h2>
          </div>
          <label className="dwx-field">
            핵심 주장
            <textarea defaultValue={v2.claim} disabled={readonly} />
          </label>
          <label className="dwx-field">
            근거 1
            <textarea defaultValue={v2.evidence1} disabled={readonly} />
          </label>
          <label className="dwx-field">
            근거 2
            <textarea defaultValue={v2.evidence2} disabled={readonly} />
          </label>
          <label className="dwx-field">
            예상 반론 또는 한계
            <textarea defaultValue={v2.counterView} disabled={readonly} />
          </label>
          <label className="dwx-field">
            토론 질문
            <textarea defaultValue={v2.question} disabled={readonly} />
          </label>
        </div>
      </div>

      <div className="dwx-card dwx-ref-panel">
        <button type="button" className="dwx-ref-toggle" onClick={() => setRefOpen((v) => !v)}>
          {refOpen ? "▼" : "▶"} 참조 패널 — 동료 의견 · 토론 요약 · 정리판
        </button>
        {refOpen && (
          <div className="dwx-ref-drawer">
            <div className="dwx-ref-tabs">
              <button type="button" className={refTab === "reviews" ? "active" : ""} onClick={() => setRefTab("reviews")}>
                동료 의견 {received.length}
              </button>
              <button type="button" className={refTab === "discussion" ? "active" : ""} onClick={() => setRefTab("discussion")}>
                토론 요약
              </button>
              <button type="button" className={refTab === "board" ? "active" : ""} onClick={() => setRefTab("board")}>
                공동 정리판
              </button>
            </div>
            {refTab === "reviews" && (
              <div className="dwx-ref-content">
                {received.map((r) => (
                  <div key={r.id} className="dwx-ref-review">
                    <p>{r.summary}</p>
                    <p className="dwx-ref-sub">놓친 반례: {r.missedCounterexample}</p>
                  </div>
                ))}
              </div>
            )}
            {refTab === "discussion" && (
              <div className="dwx-ref-content">
                <p>{summaryBoard.issuesForFinal}</p>
              </div>
            )}
            {refTab === "board" && (
              <div className="dwx-ref-content">
                <p>
                  <strong>합의:</strong> {summaryBoard.agreed}
                </p>
                <p>
                  <strong>미합의:</strong> {summaryBoard.disagreed}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="dwx-card dwx-rationale">
        <h2>변경 근거 기록</h2>
        <label className="dwx-field">
          변경된 주장
          <textarea value={rationale.changedClaim} onChange={(e) => updateRationale("changedClaim", e.target.value)} disabled={readonly} />
        </label>
        <label className="dwx-field">
          변경된 이유
          <textarea value={rationale.changedReason} onChange={(e) => updateRationale("changedReason", e.target.value)} disabled={readonly} />
        </label>
        <label className="dwx-field">
          반영한 동료 의견
          <textarea
            value={rationale.incorporatedFeedback}
            onChange={(e) => updateRationale("incorporatedFeedback", e.target.value)}
            disabled={readonly}
          />
        </label>
        <label className="dwx-field">
          유지한 기존 주장
          <textarea value={rationale.keptClaim} onChange={(e) => updateRationale("keptClaim", e.target.value)} disabled={readonly} />
        </label>
        <label className="dwx-field">
          여전히 해결되지 않은 질문
          <textarea
            value={rationale.remainingQuestion}
            onChange={(e) => updateRationale("remainingQuestion", e.target.value)}
            disabled={readonly}
          />
        </label>

        <fieldset className="dwx-reason-radios" disabled={readonly}>
          <legend>변경 이유 분류</legend>
          {REASON_OPTIONS.map((opt) => (
            <label key={opt.key} className="dwx-reason-radio">
              <input type="radio" name="reason-type" checked={reasonType === opt.key} onChange={() => setReasonType(opt.key)} />
              {opt.label}
            </label>
          ))}
        </fieldset>
        <p className="dwx-reason-note">{REASON_OPTIONS.find((o) => o.key === reasonType)?.note}</p>

        {!readonly && (
          <button type="button" className="dwx-submit-btn" disabled={!canSubmit}>
            수정본 제출
          </button>
        )}
      </div>
    </div>
  );
}
