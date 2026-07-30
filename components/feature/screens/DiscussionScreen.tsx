"use client";

import { useMemo, useState } from "react";
import {
  DwChecklistGate,
  DwDemoToggle,
  DwGateBanner,
  DwStateBadge,
  DwTagChip,
  DwWarningBanner,
} from "@/components/feature/discuss-write";
import {
  discussionPosts as initialPosts,
  draftPosts,
  groups,
  learners,
  summaryBoards,
  type DiscussionPost,
  type DiscussionTag,
} from "@/data/discussWrite";

/* 화면 설계 근거: docs/feature_discusswrite_plan.md §10.3 */

type DemoPreset = "normal" | "short" | "gated";

const PRESETS: { key: DemoPreset; label: string }[] = [
  { key: "normal", label: "3인 정상" },
  { key: "short", label: "2인 그룹" },
  { key: "gated", label: "게이트 잠김" },
];

const ALL_TAGS: DiscussionTag[] = [
  "claim",
  "evidence",
  "question",
  "counterexample",
  "summary",
  "position_change",
];

const group = groups.find((g) => g.id === "G1")!;
const summaryBoard = summaryBoards.find((s) => s.groupId === "G1")!;

function nameOf(id: string) {
  return learners.find((l) => l.id === id)?.name ?? id;
}

export function DiscussionScreen() {
  const [preset, setPreset] = useState<DemoPreset>("normal");
  const [posts, setPosts] = useState<DiscussionPost[]>(initialPosts.filter((p) => p.groupId === "G1"));
  const [selectedTag, setSelectedTag] = useState<DiscussionTag | undefined>(undefined);
  const [body, setBody] = useState("");
  const [openMemberId, setOpenMemberId] = useState<string | null>(null);
  const [claimsExpanded, setClaimsExpanded] = useState(true);

  const visibleMembers = preset === "short" ? group.memberIds.slice(0, 2) : group.memberIds;

  const claims = useMemo(
    () =>
      visibleMembers.map((id) => {
        const draft = draftPosts.find((d) => d.learnerId === id && d.version === 1);
        return { id, name: nameOf(id), claim: draft?.claim ?? "" };
      }),
    [visibleMembers]
  );

  const completion = useMemo(() => {
    const initial = posts.filter((p) => !p.replyTo).length;
    const replies = posts.filter((p) => p.replyTo).length;
    const hasSummary = posts.some((p) => p.tag === "summary");
    return [
      { label: "최초 의견 1", done: initial >= 1 },
      { label: `답글 2 (현재 ${replies})`, done: replies >= 2 },
      { label: "토론 요약 1", done: hasSummary },
    ];
  }, [posts]);

  function postMessage() {
    if (!body.trim()) return;
    setPosts((prev) => [
      ...prev,
      {
        id: `disc-local-${prev.length + 1}`,
        groupId: "G1",
        authorId: "L1",
        tag: selectedTag,
        body,
        createdAt: "방금",
        replyTo: prev.length > 0 ? prev[prev.length - 1].id : undefined,
      },
    ]);
    setBody("");
    setSelectedTag(undefined);
  }

  if (preset === "gated") {
    return (
      <div className="dw-discussion">
        <div className="dw-screen-header">
          <div>
            <p className="dw-eyebrow">Phase 3 · 소그룹 토론</p>
            <h1>소그룹 토론</h1>
          </div>
          <DwDemoToggle presets={PRESETS} current={preset} onChange={(k) => setPreset(k as DemoPreset)} />
        </div>
        <DwGateBanner
          title="토론방은 아직 열리지 않았습니다"
          conditions={[
            { label: "초안 제출", done: true, detail: "완료 07-12 21:40" },
            { label: "동료 글 평가 1/2", done: true, detail: "1건 남음" },
            { label: "동료 글 평가 2/2", done: false },
          ]}
          ctaLabel="동료평가 계속하기"
          ctaHref="/feature/discuss-write/review"
        />
      </div>
    );
  }

  return (
    <div className="dw-discussion">
      <div className="dw-screen-header">
        <div>
          <p className="dw-eyebrow">Phase 3 · 소그룹 토론</p>
          <h1>소그룹 토론</h1>
        </div>
        <div className="dw-header-badges">
          <DwStateBadge
            kind="group"
            label={preset === "short" ? "2인 · 인원 부족" : "3인 · 토론 준비 완료"}
            tone={preset === "short" ? "amber" : "gray"}
          />
          <DwDemoToggle presets={PRESETS} current={preset} onChange={(k) => setPreset(k as DemoPreset)} />
        </div>
      </div>

      {preset === "short" && (
        <DwWarningBanner>이 그룹은 2인으로 진행 중입니다 — 교수자가 통합 여부를 결정합니다.</DwWarningBanner>
      )}

      <section className="dw-claims-header">
        <div className="dw-claims-title">
          <h2>조원 주장 비교</h2>
          <button type="button" onClick={() => setClaimsExpanded((v) => !v)}>
            {claimsExpanded ? "접기 ▲" : "펼치기 ▼"}
          </button>
        </div>
        {claimsExpanded && (
          <div className="dw-claims-grid">
            {claims.map((c) => (
              <button key={c.id} type="button" className="dw-claim-card" onClick={() => setOpenMemberId(c.id)}>
                <strong>{c.name}</strong>
                <span>{c.claim}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      <div className="dw-discussion-grid">
        <section className="dw-thread">
          <h2>토론 스레드</h2>
          <div className="dw-thread-list">
            {posts.map((p) => (
              <div key={p.id} className={`dw-thread-post${p.replyTo ? " reply" : ""}`}>
                {p.replyTo && <span className="dw-thread-reply-mark" aria-hidden>↳</span>}
                {p.tag && <DwTagChip tag={p.tag} />}
                <span className="dw-thread-author">{nameOf(p.authorId)}</span>
                <p>{p.body}</p>
              </div>
            ))}
          </div>

          <div className="dw-composer">
            <p className="dw-composer-label">글쓰기 <span className="dw-optional-note">(태그는 선택)</span></p>
            <div className="dw-composer-tags">
              {ALL_TAGS.map((tag) => (
                <DwTagChip
                  key={tag}
                  tag={tag}
                  selected={selectedTag === tag}
                  onClick={() => setSelectedTag((prev) => (prev === tag ? undefined : tag))}
                />
              ))}
            </div>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="의견을 작성하세요" />
            <button type="button" className="dw-submit-btn" onClick={postMessage}>
              게시
            </button>
          </div>
        </section>

        <aside className="dw-summary-panel">
          {openMemberId && (
            <div className="dw-claim-overlay">
              <div className="dw-claim-overlay-head">
                <strong>{nameOf(openMemberId)}의 초안</strong>
                <button type="button" onClick={() => setOpenMemberId(null)}>
                  닫기 ✕
                </button>
              </div>
              <p>{draftPosts.find((d) => d.learnerId === openMemberId && d.version === 1)?.claim}</p>
              <p className="dw-claim-overlay-evidence">
                {draftPosts.find((d) => d.learnerId === openMemberId && d.version === 1)?.evidence1}
              </p>
            </div>
          )}

          <h2>공동 정리판</h2>
          <p className="dw-summary-note">그룹 공동 문서 · 마지막 수정 {nameOf(summaryBoard.lastEditedBy)}</p>
          <label className="dw-form-field">
            합의한 내용
            <textarea defaultValue={summaryBoard.agreed} />
          </label>
          <label className="dw-form-field">
            합의하지 못한 내용
            <textarea defaultValue={summaryBoard.disagreed} />
          </label>
          <label className="dw-form-field">
            추가 확인이 필요한 근거
            <textarea defaultValue={summaryBoard.evidenceToCheck} />
          </label>
          <label className="dw-form-field">
            최종 글에 반영할 쟁점
            <textarea defaultValue={summaryBoard.issuesForFinal} />
          </label>

          <DwChecklistGate items={completion} />
        </aside>
      </div>
    </div>
  );
}
