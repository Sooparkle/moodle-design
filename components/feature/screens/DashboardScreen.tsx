"use client";

import { useMemo, useState } from "react";
import { DwDemoToggle, DwStateBadge } from "@/components/feature/discuss-write";
import {
  draftPosts,
  discussionPosts,
  groups,
  learners,
  peerReviews,
  type Learner,
  type PersonalState,
} from "@/data/discussWrite";

/* 화면 설계 근거: docs/feature_discusswrite_plan.md §10.6. 차트 작성 전 dataviz 스킬 로드 완료. */

type DemoPreset = "progress" | "afterDeadline";

const PRESETS: { key: DemoPreset; label: string }[] = [
  { key: "progress", label: "진행 중" },
  { key: "afterDeadline", label: "마감 직후" },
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

const STATE_ORDER: PersonalState[] = [
  "not_started",
  "watching",
  "drafting",
  "draft_submitted",
  "reviewing",
  "review_done",
  "discussing",
  "discussion_done",
  "revising",
  "final_submitted",
  "feedback_done",
];

const STAGE_LABELS = ["초안", "평가", "토론", "수정", "피드백"];
const STAGE_END: Record<number, PersonalState> = {
  0: "draft_submitted",
  1: "review_done",
  2: "discussion_done",
  3: "final_submitted",
  4: "feedback_done",
};

function stageMark(learner: Learner, stage: number): "done" | "current" | "pending" | "missing" {
  if (stage === 0 && !learner.submittedAt) return "missing";
  const idx = STATE_ORDER.indexOf(learner.state);
  const endIdx = STATE_ORDER.indexOf(STAGE_END[stage]);
  const startIdx = stage === 0 ? 0 : STATE_ORDER.indexOf(STAGE_END[stage - 1]) + 1;
  if (idx > endIdx) return "done";
  if (idx >= startIdx && idx <= endIdx) return "current";
  return "pending";
}

const MARK_SYMBOL: Record<string, string> = { done: "●", current: "◉", pending: "○", missing: "◌" };

const roster = learners.filter((l) => !l.substitute);

export function DashboardScreen() {
  const [preset, setPreset] = useState<DemoPreset>("progress");
  const [expandedMetric, setExpandedMetric] = useState<string | null>(null);
  const [eduExpanded, setEduExpanded] = useState(false);

  const v1Drafts = draftPosts.filter((d) => d.version === 1);
  const v2Drafts = draftPosts.filter((d) => d.version === 2);

  const metrics = useMemo(() => {
    const draftMissing = roster.filter((l) => !l.substitute && !l.submittedAt);
    const reviewUnassigned = roster.filter(
      (l) => l.submittedAt && peerReviews.filter((r) => r.reviewerId === l.id).length < 2
    );
    const reviewIncomplete = peerReviews.filter((r) => !r.done);
    const groupShort = groups.filter((g) => g.status === "short");
    const discussionThin = groups.filter(
      (g) => discussionPosts.filter((p) => p.groupId === g.id && p.replyTo).length < 2
    );
    const revisionMissing = roster.filter(
      (l) => l.discussionCompletedAt && !v2Drafts.some((d) => d.learnerId === l.id)
    );
    const feedbackPending = roster.filter((l) => l.state === "final_submitted");

    return [
      { key: "draftMissing", label: "초안 미제출", count: draftMissing.length, list: draftMissing },
      { key: "reviewUnassigned", label: "평가 대상 미할당", count: reviewUnassigned.length, list: reviewUnassigned },
      {
        key: "reviewIncomplete",
        label: "동료평가 미완료",
        count: reviewIncomplete.length,
        list: reviewIncomplete
          .map((r) => roster.find((l) => l.id === r.reviewerId))
          .filter((l): l is Learner => Boolean(l)),
      },
      {
        key: "groupShort",
        label: "그룹 준비 인원 부족",
        count: groupShort.length,
        list: groupShort.flatMap((g) => g.memberIds.map((id) => roster.find((l) => l.id === id)!).filter(Boolean)),
      },
      {
        key: "discussionThin",
        label: "토론 답글 부족",
        count: discussionThin.length,
        list: discussionThin.flatMap((g) => g.memberIds.map((id) => roster.find((l) => l.id === id)!).filter(Boolean)),
      },
      { key: "revisionMissing", label: "수정본 미제출", count: revisionMissing.length, list: revisionMissing },
      { key: "feedbackPending", label: "교수 피드백 대기", count: feedbackPending.length, list: feedbackPending },
    ];
  }, [v2Drafts]);

  const eduMetrics = useMemo(() => {
    const totalQuotes = v1Drafts.reduce((sum, d) => sum + d.quotes.length, 0);
    const linkedQuotes = v1Drafts.reduce((sum, d) => sum + d.quotes.filter((q) => q.linkedTo).length, 0);
    const counterViewRatio = v1Drafts.filter((d) => d.counterView.trim().length > 0).length / v1Drafts.length;
    const revisedRatio = v2Drafts.length / v1Drafts.length;
    const counterexampleCount = peerReviews.filter((r) => r.missedCounterexample.trim().length > 0).length;
    const diffRatios = v2Drafts.map((v2) => {
      const v1 = v1Drafts.find((d) => d.learnerId === v2.learnerId);
      if (!v1) return 0;
      return Math.abs(v2.claim.length - v1.claim.length) / v1.claim.length;
    });
    const avgDiff = diffRatios.length ? diffRatios.reduce((a, b) => a + b, 0) / diffRatios.length : 0;

    return {
      linkedRatio: totalQuotes ? linkedQuotes / totalQuotes : 0,
      counterViewRatio,
      revisedRatio,
      avgDiff,
      counterexampleCount,
    };
  }, [v1Drafts, v2Drafts]);

  return (
    <div className="dw-dashboard">
      <div className="dw-screen-header">
        <div>
          <p className="dw-eyebrow">Phase 6 · 운영 대시보드</p>
          <h1>운영 · 활동: 토론-글쓰기 1차시</h1>
        </div>
        <DwDemoToggle presets={PRESETS} current={preset} onChange={(k) => setPreset(k as DemoPreset)} />
      </div>

      <section>
        <h2 className="dw-dashboard-section-title">운영 병목</h2>
        <div className="dw-metric-grid">
          {metrics.map((m) => (
            <div key={m.key} className={`dw-metric-card${m.count === 0 ? " zero" : ""}`}>
              <button type="button" onClick={() => setExpandedMetric(expandedMetric === m.key ? null : m.key)}>
                <span className="dw-metric-count">{m.count}</span>
                <span className="dw-metric-label">{m.label}</span>
              </button>
              {expandedMetric === m.key && m.count > 0 && (
                <ul className="dw-metric-drilldown">
                  {m.list.map((l) => (
                    <li key={l.id}>
                      <span>{l.name}</span>
                      <DwStateBadge kind="personal" label={STATE_LABEL[l.state]} tone="gray" />
                      <span className="dw-metric-group">{groups.find((g) => g.id === l.groupId)?.name}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        {preset === "afterDeadline" && (
          <p className="dw-dashboard-note">마감 직후 스냅샷 — 미제출·지각 건이 위 지표에 이미 반영되어 있습니다.</p>
        )}
      </section>

      <section>
        <h2 className="dw-dashboard-section-title">그룹 준비 보드</h2>
        <div className="dw-matrix-scroll">
          <table className="dw-matrix">
            <thead>
              <tr>
                <th>그룹</th>
                {STAGE_LABELS.map((s) => (
                  <th key={s}>{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {groups.map((g) => (
                <tr key={g.id}>
                  <td>
                    {g.name}
                    {g.status === "short" && <span className="dw-matrix-warn">⚠ 2인 진행</span>}
                  </td>
                  {STAGE_LABELS.map((_, stageIdx) => (
                    <td key={stageIdx}>
                      {g.memberIds.map((id) => {
                        const learner = roster.find((l) => l.id === id);
                        if (!learner) return null;
                        const mark = stageMark(learner, stageIdx);
                        return (
                          <span
                            key={id}
                            className={`dw-matrix-dot dw-matrix-dot-${mark}`}
                            title={`${learner.name} · ${STATE_LABEL[learner.state]}`}
                          >
                            {MARK_SYMBOL[mark]}
                          </span>
                        );
                      })}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="dw-edu-section">
        <button type="button" className="dw-edu-toggle" onClick={() => setEduExpanded((v) => !v)}>
          {eduExpanded ? "▼" : "▶"} 교육 지표 (참고용 · 표본 검수 전)
        </button>
        {eduExpanded && (
          <div className="dw-edu-content">
            <div className="dw-edu-ratio">
              <span>영상 근거 연결 비율</span>
              <div className="dw-ratio-bar">
                <div className="dw-ratio-bar-fill" style={{ width: `${Math.round(eduMetrics.linkedRatio * 100)}%` }} />
              </div>
              <span className="dw-ratio-value">{Math.round(eduMetrics.linkedRatio * 100)}%</span>
            </div>
            <div className="dw-edu-ratio">
              <span>반론 포함 비율</span>
              <div className="dw-ratio-bar">
                <div className="dw-ratio-bar-fill" style={{ width: `${Math.round(eduMetrics.counterViewRatio * 100)}%` }} />
              </div>
              <span className="dw-ratio-value">{Math.round(eduMetrics.counterViewRatio * 100)}%</span>
            </div>
            <div className="dw-edu-ratio">
              <span>토론 후 주장 범위 수정 비율</span>
              <div className="dw-ratio-bar">
                <div className="dw-ratio-bar-fill" style={{ width: `${Math.round(eduMetrics.revisedRatio * 100)}%` }} />
              </div>
              <span className="dw-ratio-value">{Math.round(eduMetrics.revisedRatio * 100)}%</span>
            </div>
            <p className="dw-edu-figure">
              초안 대비 최종 글 차이(주장 문장 길이 기준 평균 변화율): <strong>{Math.round(eduMetrics.avgDiff * 100)}%</strong>
            </p>
            <p className="dw-edu-figure">
              동료평가에서 제시된 반례 수: <strong>{eduMetrics.counterexampleCount}건</strong>
            </p>
            <div className="dw-edu-figure">
              수정 이유 유형 분포(표본 2건):
              <ul className="dw-edu-list">
                <li>주장 범위 축소 — 1건</li>
                <li>주장 유지 · 근거 보강 — 1건</li>
              </ul>
            </div>
            <p className="dw-edu-caveat">ⓘ 표본 검수 후 해석 — 반례 태그가 많다고 좋은 토론이라 자동 해석하지 않습니다.</p>
          </div>
        )}
      </section>
    </div>
  );
}
