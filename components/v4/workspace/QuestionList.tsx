"use client";

import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import type { WorkspaceQuestion } from "@/data/v4";
import type { WsTab } from "@/components/v4/workspace/WorkspaceApp";

/* 좌측 문항 리스트 — 이메일 클라이언트 패턴의 컴팩트 행(§2.2).
   행 클릭 = 선택(우측 편집), 체크박스 = 일괄 작업 대상. */

export default function QuestionList({
  ref,
  questions,
  tab,
  search,
  selectedId,
  checkedIds,
  onTab,
  onSearch,
  onSelect,
  onToggleCheck,
}: {
  ref?: React.Ref<HTMLDivElement>;
  questions: WorkspaceQuestion[];
  tab: WsTab;
  search: string;
  selectedId: string | null;
  checkedIds: string[];
  onTab: (tab: WsTab) => void;
  onSearch: (search: string) => void;
  onSelect: (id: string) => void;
  onToggleCheck: (id: string) => void;
}) {
  return (
    <div className="v4-ws-list" ref={ref} tabIndex={-1} aria-label="문항 목록">
      <div className="v4-ws-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "quiz"}
          className={tab === "quiz" ? "active" : ""}
          onClick={() => onTab("quiz")}
        >
          퀴즈 문항
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "bank"}
          className={tab === "bank" ? "active" : ""}
          onClick={() => onTab("bank")}
        >
          질문 은행
        </button>
      </div>

      {tab === "bank" && (
        <div className="v4-ws-search">
          <Icon name="search" size={14} />
          <input
            type="text"
            value={search}
            placeholder="은행에서 검색"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
      )}

      <p className="v4-ws-kbd-hint">
        <kbd>j</kbd>/<kbd>k</kbd> 이동 · <kbd>Enter</kbd> 편집 · <kbd>Esc</kbd>{" "}
        목록
      </p>

      <ul>
        {questions.map((q) => (
          <li
            key={q.id}
            className={`v4-ws-row ${q.id === selectedId ? "selected" : ""}`}
          >
            <input
              type="checkbox"
              checked={checkedIds.includes(q.id)}
              onChange={() => onToggleCheck(q.id)}
              aria-label={`${q.name} 선택`}
            />
            <button type="button" className="v4-ws-row-main" onClick={() => onSelect(q.id)}>
              <span className="v4-ws-row-top">
                <span className="v4-ws-no">{q.no}</span>
                <span className="v4-ws-type">{q.type}</span>
                <span className="v4-ws-name">{q.name}</span>
              </span>
              <span className="v4-ws-row-bottom">
                <span className="v4-ws-points">{q.points}점</span>
                {tab === "bank" && q.inQuiz && (
                  <span className="v4-ws-inquiz">퀴즈에 포함됨</span>
                )}
                <Badge tone={q.status === "draft" ? "warning" : "success"}>
                  {q.status === "draft" ? "초안" : "준비됨"}
                </Badge>
              </span>
            </button>
          </li>
        ))}
        {questions.length === 0 && (
          <li className="v4-ws-empty">
            {tab === "quiz"
              ? "퀴즈에 담긴 문항이 없습니다. 질문 은행에서 추가하세요."
              : "검색 결과가 없습니다."}
          </li>
        )}
      </ul>
    </div>
  );
}
