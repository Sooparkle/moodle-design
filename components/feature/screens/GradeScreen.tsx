"use client";

import { useEffect, useState } from "react";
import {
  DwDemoToggle,
  DwStateBadge,
  DwTagChip,
} from "@/components/feature/discuss-write";
import {
  discussionPosts,
  draftPosts,
  learners,
  peerReviews,
  summaryBoards,
  type PersonalState,
} from "@/data/discussWrite";

/* 화면 설계 근거: docs/feature_discusswrite_plan.md §10.5 */

type DemoPreset = "normal" | "missing" | "late";

const PRESETS: { key: DemoPreset; label: string }[] = [
  { key: "normal", label: "최종 제출자" },
  { key: "missing", label: "미제출자" },
  { key: "late", label: "지각 제출자" },
];

const STATE_LABEL: Record<PersonalState, string> = {
  not_started: "미시작",
  watching: "영상 학습 중",
  drafting: "초안 작성 중",
  draft_submitted: "초안 제출",
  reviewing: "동료평가 중",
  review_done: "동료평가 완료",
  discussing: "토론 중",
  discussion_done: "토론 완료",
  revising: "수정본 작성 중",
  final_submitted: "최종 제출",
  feedback_done: "피드백 완료",
};

const RATIONALE_SUMMARY: Record<string, string> = {
  L1: "주장 범위 축소 — \"암기 '위주로만' 설계된 학습은 개념 이해를 방해하지만, 암기 자체가 이해의 적이라는 뜻은 아니다.\"",
  L2: "주장 유지 · 근거 보강 — 적용 활동에 피드백 조건을 추가해 근거를 보강했다.",
};

const RUBRIC_ITEMS: { key: string; label: string; base: number }[] = [
  { key: "draft", label: "초안 구조와 근거", base: 20 },
  { key: "review", label: "동료평가 수행 품질", base: 15 },
  { key: "discussion", label: "토론 참여와 응답 품질", base: 20 },
  { key: "revision", label: "수정 과정과 변경 이유", base: 25 },
  { key: "final", label: "최종 글의 논리성", base: 20 },
];

const roster = learners.filter((l) => !l.substitute);

export function GradeScreen() {
  const [preset, setPreset] = useState<DemoPreset>("normal");
  const [selectedId, setSelectedId] = useState("L1");
  const [panelOpen, setPanelOpen] = useState(false);
  const [panelTab, setPanelTab] = useState<"reviews" | "log" | "board">("reviews");
  const [scores, setScores] = useState<Record<string, number>>(() =>
    Object.fromEntries(RUBRIC_ITEMS.map((r) => [r.key, r.base]))
  );
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setPanelOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const activeSelectedId =
    preset === "missing" ? "L4" : preset === "late" ? "L1" : selectedId;
  const learner = learners.find((l) => l.id === activeSelectedId)!;
  const v1 = draftPosts.find((d) => d.learnerId === activeSelectedId && d.version === 1);
  const v2 = draftPosts.find((d) => d.learnerId === activeSelectedId && d.version === 2);
  const received = peerReviews.filter((r) => r.targetPostId === v1?.id);
  const groupPosts = discussionPosts.filter((p) => p.groupId === learner.groupId);
  const board = summaryBoards.find((s) => s.groupId === learner.groupId);

  const total = RUBRIC_ITEMS.reduce((sum, r) => sum + (scores[r.key] ?? 0), 0);

  function updateScore(key: string, value: number) {
    setScores((prev) => ({ ...prev, [key]: value }));
  }

  function quotePost(body: string, author: string) {
    setFeedback((prev) => `${prev}${prev ? "\n" : ""}> ${author}: ${body}\n`);
  }

  return (
    <div className="dw-grade">
      <div className="dw-screen-header">
        <div>
          <p className="dw-eyebrow">Phase 5 · 교수자 첨삭</p>
          <h1>교수자 첨삭</h1>
        </div>
        <DwDemoToggle presets={PRESETS} current={preset} onChange={(k) => setPreset(k as DemoPreset)} />
      </div>

      <div className="dw-learner-selector">
        <label>
          학습자
          <select value={activeSelectedId} onChange={(e) => setSelectedId(e.target.value)} disabled={preset !== "normal"}>
            {roster.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name} · {STATE_LABEL[l.state]}
              </option>
            ))}
          </select>
        </label>
        <DwStateBadge kind="personal" label={STATE_LABEL[learner.state]} tone={v2 ? "teal" : "gray"} />
        {learner.late && <DwStateBadge kind="activity" label="지각 제출" tone="amber" />}
      </div>

      {!v1 ? (
        <div className="dw-grade-empty">
          <p>첨삭할 제출물이 없습니다.</p>
          <p className="dw-grade-empty-note">마감 후 강제 공개 여부는 교수자가 결정합니다.</p>
        </div>
      ) : (
        <>
          <div className="dw-grade-compare">
            <div className="dw-revise-pane readonly">
              <h2>V1 · 토론 전 원본</h2>
              <dl>
                <dt>핵심 주장</dt>
                <dd>{v1.claim}</dd>
                <dt>근거 1 {v1.quotes[0] && <span className="dw-quote-chip">⏱{v1.quotes[0].time}</span>}</dt>
                <dd>{v1.evidence1}</dd>
              </dl>
            </div>
            <div className="dw-revise-pane">
              <div className="dw-grade-pane-head">
                <h2>V2 · {v2 ? "최종 수정본" : "미제출"}</h2>
                {preset === "late" && <DwStateBadge kind="activity" label="지각 제출 07-16 01:20" tone="amber" />}
                <button type="button" className="dw-panel-open-btn" onClick={() => setPanelOpen(true)}>
                  ≡ 보조 패널
                </button>
              </div>
              {v2 ? (
                <dl>
                  <dt>핵심 주장</dt>
                  <dd>{v2.claim}</dd>
                  <dt>근거 1</dt>
                  <dd>{v2.evidence1}</dd>
                </dl>
              ) : (
                <p className="dw-grade-empty-note">아직 수정본을 제출하지 않았습니다.</p>
              )}
            </div>
          </div>

          {RATIONALE_SUMMARY[activeSelectedId] && (
            <div className="dw-rationale-summary">
              <strong>변경 근거(학습자 작성):</strong> {RATIONALE_SUMMARY[activeSelectedId]}
            </div>
          )}

          <div className="dw-rubric">
            <h2>평가 입력</h2>
            <p className="dw-rubric-note">ⓘ 입장을 바꾼 것 자체에 가산점을 주지 않습니다.</p>
            <div className="dw-rubric-grid">
              {RUBRIC_ITEMS.map((r) => (
                <label key={r.key} className="dw-rubric-item">
                  {r.label}
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={scores[r.key]}
                    onChange={(e) => updateScore(r.key, Number(e.target.value))}
                  />
                </label>
              ))}
            </div>
            <p className={`dw-rubric-total${total !== 100 ? " warn" : ""}`}>합계 {total}점 {total !== 100 && "(100점이 되어야 합니다)"}</p>
            <label className="dw-form-field">
              피드백 코멘트
              <textarea value={feedback} onChange={(e) => setFeedback(e.target.value)} placeholder="토론 로그에서 글을 인용해 근거를 남길 수 있습니다" />
            </label>
            <button type="button" className="dw-submit-btn">
              평가 저장
            </button>
          </div>
        </>
      )}

      {panelOpen && (
        <div className="dw-panel-backdrop" onClick={() => setPanelOpen(false)}>
          <aside className="dw-side-panel" onClick={(e) => e.stopPropagation()}>
            <div className="dw-side-panel-head">
              <div className="dw-ref-tabs">
                <button type="button" className={panelTab === "reviews" ? "active" : ""} onClick={() => setPanelTab("reviews")}>
                  동료평가
                </button>
                <button type="button" className={panelTab === "log" ? "active" : ""} onClick={() => setPanelTab("log")}>
                  토론 로그
                </button>
                <button type="button" className={panelTab === "board" ? "active" : ""} onClick={() => setPanelTab("board")}>
                  공동 정리판
                </button>
              </div>
              <button type="button" onClick={() => setPanelOpen(false)}>
                ✕
              </button>
            </div>
            <div className="dw-side-panel-body">
              {panelTab === "reviews" &&
                (received.length ? (
                  received.map((r) => (
                    <div key={r.id} className="dw-ref-review">
                      <p>{r.summary}</p>
                      <p className="dw-ref-sub">놓친 반례: {r.missedCounterexample}</p>
                    </div>
                  ))
                ) : (
                  <p className="dw-grade-empty-note">받은 동료평가가 없습니다.</p>
                ))}
              {panelTab === "log" &&
                groupPosts.map((p) => {
                  const author = learners.find((l) => l.id === p.authorId)?.name ?? p.authorId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className="dw-log-post"
                      onClick={() => quotePost(p.body, author)}
                    >
                      {p.tag && <DwTagChip tag={p.tag} />}
                      <span className="dw-thread-author">{author}</span>
                      <p>{p.body}</p>
                    </button>
                  );
                })}
              {panelTab === "board" && board && (
                <div className="dw-ref-content">
                  <p><strong>합의:</strong> {board.agreed}</p>
                  <p><strong>미합의:</strong> {board.disagreed}</p>
                  <p><strong>최종 글 쟁점:</strong> {board.issuesForFinal}</p>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
