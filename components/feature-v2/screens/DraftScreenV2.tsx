"use client";

import { useMemo, useState } from "react";
import { DwxAvatar, DwxChecklistGate, DwxDemoToggle, DwxWarningBanner } from "@/components/feature-v2/discuss-write-v2";
import { draftPosts, type TimestampQuote } from "@/data/discussWrite";

/* v1 대응 화면: components/feature/screens/DraftScreen.tsx
   재해석 범위: docs/feature_discusswrite_discussion_v2_exploration.md §3.1 B × §3.2 ①.
   데이터 바인딩·게이팅·제출 조건 로직은 v1과 동일 — 카드형 시각 문법만 적용했다. */

type DemoPreset = "normal" | "deadline" | "late";

const PRESETS: { key: DemoPreset; label: string }[] = [
  { key: "normal", label: "작성 중" },
  { key: "deadline", label: "마감 임박" },
  { key: "late", label: "마감 후 지각" },
];

const REQUIRED_CHAR_TARGET = 500;

const baseDraft = draftPosts.find((d) => d.id === "draft-v1-L1")!;

export function DraftScreenV2() {
  const [preset, setPreset] = useState<DemoPreset>("normal");
  const [quotes, setQuotes] = useState<TimestampQuote[]>(baseDraft.quotes);
  const [fields, setFields] = useState({
    claim: baseDraft.claim,
    evidence1: baseDraft.evidence1,
    evidence2: baseDraft.evidence2,
    unclearPoint: baseDraft.unclearPoint,
    counterView: baseDraft.counterView,
    question: baseDraft.question,
  });

  function updateField(key: keyof typeof fields, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  function addQuote() {
    const nextTime = `${String(Math.min(23, quotes.length + 9)).padStart(2, "0")}:${String(
      (quotes.length * 17 + 5) % 60
    ).padStart(2, "0")}`;
    setQuotes((prev) => [...prev, { time: nextTime, videoSummary: "", myJudgement: "" }]);
  }

  function linkQuote(index: number, linkedTo: TimestampQuote["linkedTo"]) {
    setQuotes((prev) => prev.map((q, i) => (i === index ? { ...q, linkedTo: linkedTo || undefined } : q)));
  }

  function quoteTimeFor(evidence: "evidence1" | "evidence2") {
    return quotes.find((q) => q.linkedTo === evidence)?.time;
  }

  const checklist = useMemo(
    () => [
      { label: "주장 작성", done: fields.claim.trim().length > 0 },
      { label: "근거 2개", done: fields.evidence1.trim().length > 0 && fields.evidence2.trim().length > 0 },
      { label: "근거 중 1개 이상 영상 시점 연결", done: quotes.some((q) => q.linkedTo) },
      { label: "반론 또는 한계 1개", done: fields.counterView.trim().length > 0 },
      { label: "토론 질문 1개", done: fields.question.trim().length > 0 },
    ],
    [fields, quotes]
  );

  const charCount = Object.values(fields).join("").length;
  const charRatio = Math.min(100, Math.round((charCount / REQUIRED_CHAR_TARGET) * 100));
  const canSubmit = checklist.every((c) => c.done);

  return (
    <div className="dwx-draft">
      <div className="dwx-screen-header">
        <div>
          <p className="dwx-eyebrow">Phase 1 · 영상 근거 + 초안</p>
          <h1>영상을 보며 초안을 작성합니다</h1>
        </div>
        <DwxDemoToggle presets={PRESETS} current={preset} onChange={(k) => setPreset(k as DemoPreset)} />
      </div>

      {preset === "deadline" && (
        <DwxWarningBanner>마감 임박 D-1 — 자정까지 초안을 제출하지 않으면 지각 제출로 기록됩니다.</DwxWarningBanner>
      )}
      {preset === "late" && (
        <DwxWarningBanner>
          마감이 지났습니다 — 지금 제출하면 <strong>지각 제출</strong>로 기록되고, 동료평가 대상 재할당 여부는
          교수자가 결정합니다.
        </DwxWarningBanner>
      )}

      <div className="dwx-draft-grid">
        <div className="dwx-card dwx-video-card">
          <div className="dwx-video-frame">
            <div className="dwx-video-thumb" aria-hidden />
            <div className="dwx-video-progress">
              <div className="dwx-video-progress-bar" style={{ width: "34%" }} />
              <span className="dwx-video-time">08:32</span>
            </div>
            <div className="dwx-video-controls">
              <button type="button" className="dwx-video-play" aria-label="재생">
                ▶
              </button>
              <button type="button" className="dwx-video-quote-btn" onClick={addQuote}>
                현재 시점 인용 ✚
              </button>
            </div>
          </div>

          <section className="dwx-quote-list">
            <h2>내 인용 ({quotes.length})</h2>
            {quotes.map((q, i) => (
              <div key={`${q.time}-${i}`} className="dwx-card dwx-quote-card">
                <div className="dwx-quote-head">
                  <DwxAvatar name="나" size="sm" />
                  <span className="dwx-quote-time">[{q.time}]</span>
                  <select
                    value={q.linkedTo ?? ""}
                    onChange={(e) => linkQuote(i, (e.target.value || undefined) as TimestampQuote["linkedTo"])}
                  >
                    <option value="">근거 지정 — 연결 안 됨</option>
                    <option value="evidence1">근거 1에 연결</option>
                    <option value="evidence2">근거 2에 연결</option>
                  </select>
                </div>
                <label className="dwx-field">
                  영상 내용 요약
                  <textarea
                    value={q.videoSummary}
                    onChange={(e) =>
                      setQuotes((prev) => prev.map((qq, ii) => (ii === i ? { ...qq, videoSummary: e.target.value } : qq)))
                    }
                  />
                </label>
                <label className="dwx-field">
                  나의 판단
                  <textarea
                    value={q.myJudgement}
                    onChange={(e) =>
                      setQuotes((prev) => prev.map((qq, ii) => (ii === i ? { ...qq, myJudgement: e.target.value } : qq)))
                    }
                  />
                </label>
              </div>
            ))}
          </section>
        </div>

        <div className="dwx-draft-writer">
          <section className="dwx-card dwx-draft-composer">
            <div className="dwx-composer-head">
              <DwxAvatar name="나" />
              <h2>초안 작성</h2>
            </div>
            <label className="dwx-field">
              핵심 주장
              <textarea value={fields.claim} onChange={(e) => updateField("claim", e.target.value)} />
            </label>
            <label className="dwx-field">
              근거 1 {quoteTimeFor("evidence1") && <span className="dwx-quote-chip">⏱{quoteTimeFor("evidence1")}</span>}
              <textarea value={fields.evidence1} onChange={(e) => updateField("evidence1", e.target.value)} />
            </label>
            <label className="dwx-field">
              근거 2 {quoteTimeFor("evidence2") && <span className="dwx-quote-chip">⏱{quoteTimeFor("evidence2")}</span>}
              <textarea value={fields.evidence2} onChange={(e) => updateField("evidence2", e.target.value)} />
            </label>
            <label className="dwx-field">
              이해되지 않는 부분
              <textarea value={fields.unclearPoint} onChange={(e) => updateField("unclearPoint", e.target.value)} />
            </label>
            <label className="dwx-field">
              예상 반론 또는 적용 한계
              <textarea value={fields.counterView} onChange={(e) => updateField("counterView", e.target.value)} />
            </label>
            <label className="dwx-field">
              토론 질문
              <textarea value={fields.question} onChange={(e) => updateField("question", e.target.value)} />
            </label>
          </section>

          <section className="dwx-card dwx-draft-gate">
            <DwxChecklistGate items={checklist} />
            <div className="dwx-char-progress">
              <div className="dwx-char-bar">
                <div
                  className={`dwx-char-bar-fill${charCount < REQUIRED_CHAR_TARGET ? " warn" : ""}`}
                  style={{ width: `${charRatio}%` }}
                />
              </div>
              <span className="dwx-char-count">
                {charCount}자 {charCount < REQUIRED_CHAR_TARGET && "· 권장 분량(500자)에 미치지 못합니다"}
              </span>
            </div>
            <button
              type="button"
              className="dwx-submit-btn"
              disabled={!canSubmit}
              title={!canSubmit ? "필수 조건을 모두 충족해야 제출할 수 있습니다" : undefined}
            >
              {preset === "late" ? "지각 제출로 초안 제출" : "초안 제출"}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
