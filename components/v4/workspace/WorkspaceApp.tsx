"use client";

import { useCallback, useEffect, useReducer, useRef } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import QuestionList from "@/components/v4/workspace/QuestionList";
import EditPanel, { type EditableFields } from "@/components/v4/workspace/EditPanel";
import BulkActionBar from "@/components/v4/workspace/BulkActionBar";
import CommandPalette from "@/components/v4/workspace/CommandPalette";
import AiDraftButton from "@/components/v4/workspace/AiDraftButton";
import {
  workspaceQuestions,
  aiDraftBatch,
  quizInfo,
  type WorkspaceQuestion,
} from "@/data/v4";

/* ② 워크스페이스 루트 — 반복 작업 도구의 문법(분할 뷰·키보드·일괄
   작업, 문서 §2)을 한 화면에 담는 클라이언트 섬. 전부 인메모리
   (리로드 시 초기화되는 프로토타입).
   키보드는 가속 수단일 뿐, 모든 동작에 마우스 동선이 있다(§2.5). */

export type WsTab = "quiz" | "bank";

interface WsState {
  questions: WorkspaceQuestion[];
  tab: WsTab;
  selectedId: string | null;
  checkedIds: string[];
  dirty: boolean;
  /* dirty 상태에서 이동하려던 목적지 — 커스텀 확인 다이얼로그가 소비 */
  pendingNav: { kind: "select"; id: string } | { kind: "tab"; tab: WsTab } | null;
  pane: "list" | "edit"; // 좁은 화면에서 리스트→상세 2단계(§2.5)
  search: string;
  paletteOpen: boolean;
  generating: boolean;
  savedFlash: boolean;
}

type WsAction =
  | { type: "select"; id: string }
  | { type: "requestSelect"; id: string }
  | { type: "setTab"; tab: WsTab }
  | { type: "requestTab"; tab: WsTab }
  | { type: "confirmNav"; discard: boolean; fields?: EditableFields }
  | { type: "cancelNav" }
  | { type: "toggleCheck"; id: string }
  | { type: "clearChecks" }
  | { type: "setDirty"; dirty: boolean }
  | { type: "save"; id: string; fields: EditableFields }
  | { type: "clearFlash" }
  | { type: "approve"; id: string }
  | { type: "bulkPoints"; points: number }
  | { type: "bulkAddToQuiz" }
  | { type: "bulkDelete" }
  | { type: "addToQuiz"; id: string; add: boolean }
  | { type: "setSearch"; search: string }
  | { type: "setPane"; pane: "list" | "edit" }
  | { type: "setPalette"; open: boolean }
  | { type: "setGenerating"; generating: boolean }
  | { type: "addDrafts" }
  | { type: "moveSelection"; delta: 1 | -1; visibleIds: string[] };

function applyFields(
  questions: WorkspaceQuestion[],
  id: string,
  fields: EditableFields,
): WorkspaceQuestion[] {
  return questions.map((q) =>
    q.id === id
      ? {
          ...q,
          name: fields.name,
          fullText: fields.fullText,
          answer: fields.answer,
          points: fields.points,
        }
      : q,
  );
}

function reducer(state: WsState, action: WsAction): WsState {
  switch (action.type) {
    case "requestSelect":
      if (action.id === state.selectedId) return state;
      if (state.dirty)
        return { ...state, pendingNav: { kind: "select", id: action.id } };
      return { ...state, selectedId: action.id, dirty: false, pane: "edit" };
    case "select":
      return { ...state, selectedId: action.id, dirty: false, pane: "edit" };
    case "requestTab":
      if (action.tab === state.tab) return state;
      if (state.dirty)
        return { ...state, pendingNav: { kind: "tab", tab: action.tab } };
      return { ...state, tab: action.tab, checkedIds: [], pane: "list" };
    case "setTab":
      return { ...state, tab: action.tab, checkedIds: [], pane: "list" };
    case "confirmNav": {
      if (!state.pendingNav) return state;
      let questions = state.questions;
      if (!action.discard && action.fields && state.selectedId) {
        questions = applyFields(questions, state.selectedId, action.fields);
      }
      const base = { ...state, questions, dirty: false, pendingNav: null };
      return state.pendingNav.kind === "select"
        ? { ...base, selectedId: state.pendingNav.id, pane: "edit" as const }
        : { ...base, tab: state.pendingNav.tab, checkedIds: [], pane: "list" as const };
    }
    case "cancelNav":
      return { ...state, pendingNav: null };
    case "toggleCheck":
      return {
        ...state,
        checkedIds: state.checkedIds.includes(action.id)
          ? state.checkedIds.filter((c) => c !== action.id)
          : [...state.checkedIds, action.id],
      };
    case "clearChecks":
      return { ...state, checkedIds: [] };
    case "setDirty":
      return { ...state, dirty: action.dirty };
    case "save":
      return {
        ...state,
        questions: applyFields(state.questions, action.id, action.fields),
        dirty: false,
        savedFlash: true,
      };
    case "clearFlash":
      return { ...state, savedFlash: false };
    case "approve":
      return {
        ...state,
        questions: state.questions.map((q) =>
          q.id === action.id ? { ...q, status: "ready", version: "v1" } : q,
        ),
      };
    case "bulkPoints":
      return {
        ...state,
        questions: state.questions.map((q) =>
          state.checkedIds.includes(q.id) ? { ...q, points: action.points } : q,
        ),
        checkedIds: [],
      };
    case "bulkAddToQuiz":
      return {
        ...state,
        questions: state.questions.map((q) =>
          state.checkedIds.includes(q.id) && q.status === "ready"
            ? { ...q, inQuiz: true }
            : q,
        ),
        checkedIds: [],
      };
    case "bulkDelete":
      return {
        ...state,
        questions: state.questions.filter((q) => !state.checkedIds.includes(q.id)),
        selectedId: state.checkedIds.includes(state.selectedId ?? "")
          ? null
          : state.selectedId,
        checkedIds: [],
      };
    case "addToQuiz":
      return {
        ...state,
        questions: state.questions.map((q) =>
          q.id === action.id ? { ...q, inQuiz: action.add } : q,
        ),
      };
    case "setSearch":
      return { ...state, search: action.search };
    case "setPane":
      return { ...state, pane: action.pane };
    case "setPalette":
      return { ...state, paletteOpen: action.open };
    case "setGenerating":
      return { ...state, generating: action.generating };
    case "addDrafts": {
      const maxNo = Math.max(...state.questions.map((q) => q.no), 0);
      const drafts = aiDraftBatch.map((d, i) => ({ ...d, no: maxNo + i + 1 }));
      return {
        ...state,
        questions: [...state.questions, ...drafts],
        generating: false,
        tab: "bank",
        selectedId: drafts[0].id,
      };
    }
    case "moveSelection": {
      const { visibleIds } = action;
      if (visibleIds.length === 0) return state;
      const cur = visibleIds.indexOf(state.selectedId ?? "");
      const nextIndex =
        cur === -1
          ? 0
          : Math.min(Math.max(cur + action.delta, 0), visibleIds.length - 1);
      return { ...state, selectedId: visibleIds[nextIndex], dirty: false };
    }
    default:
      return state;
  }
}

export default function WorkspaceApp({ initialTab }: { initialTab: WsTab }) {
  const [state, dispatch] = useReducer(reducer, {
    questions: workspaceQuestions,
    tab: initialTab,
    selectedId: workspaceQuestions[0]?.id ?? null,
    checkedIds: [],
    dirty: false,
    pendingNav: null,
    pane: "list",
    search: "",
    paletteOpen: false,
    generating: false,
    savedFlash: false,
  });

  const editPanelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  /* dirty 이동 확인 다이얼로그의 "저장 후 이동"이 현재 편집값을 읽어갈 통로 */
  const currentFieldsRef = useRef<EditableFields | null>(null);

  const visible = state.questions
    .filter((q) => (state.tab === "quiz" ? q.inQuiz : true))
    .filter(
      (q) =>
        state.tab === "quiz" ||
        state.search.trim() === "" ||
        q.name.includes(state.search) ||
        q.fullText.includes(state.search),
    )
    .sort((a, b) => a.no - b.no);
  const visibleIds = visible.map((q) => q.id);

  const selected =
    state.questions.find((q) => q.id === state.selectedId) ?? null;

  /* 편집 중 이탈 보호 — destructive 방지 규칙(v2 §3.5) 승계 */
  useEffect(() => {
    if (!state.dirty) return;
    const handler = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [state.dirty]);

  const generateDrafts = useCallback(() => {
    if (state.generating) return;
    dispatch({ type: "setGenerating", generating: true });
    setTimeout(() => dispatch({ type: "addDrafts" }), 800);
  }, [state.generating]);

  /* 키보드 — j/k·↑↓ 이동, Enter 편집 포커스, Esc 리스트 복귀, ⌘/Ctrl+K 팔레트 */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        dispatch({ type: "setPalette", open: !state.paletteOpen });
        return;
      }
      if (state.paletteOpen || state.pendingNav) return;
      const target = e.target as HTMLElement;
      const inField =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT";
      if (e.key === "Escape") {
        if (inField) {
          target.blur();
        }
        dispatch({ type: "setPane", pane: "list" });
        listRef.current?.focus();
        return;
      }
      if (inField) return;
      if (e.key === "j" || e.key === "ArrowDown") {
        e.preventDefault();
        dispatch({ type: "moveSelection", delta: 1, visibleIds });
      } else if (e.key === "k" || e.key === "ArrowUp") {
        e.preventDefault();
        dispatch({ type: "moveSelection", delta: -1, visibleIds });
      } else if (e.key === "Enter" && state.selectedId) {
        e.preventDefault();
        dispatch({ type: "setPane", pane: "edit" });
        const first = editPanelRef.current?.querySelector<HTMLElement>(
          "input, textarea",
        );
        first?.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [state.paletteOpen, state.pendingNav, state.selectedId, visibleIds]);

  return (
    <div className={`v4-workspace pane-${state.pane}`}>
      <header className="v4-ws-toolbar">
        <div className="v4-ws-toolbar-left">
          <Link href="/v4" className="v4-ws-back">
            <Icon name="chevronLeft" size={14} />
            v4 허브
          </Link>
          <h1>문항 워크스페이스</h1>
          <span className="v4-ws-context">
            {quizInfo.session} · {quizInfo.name}
          </span>
        </div>
        <div className="v4-ws-toolbar-right">
          <AiDraftButton generating={state.generating} onGenerate={generateDrafts} />
          <button
            type="button"
            className="v4-ws-palette-hint"
            onClick={() => dispatch({ type: "setPalette", open: true })}
          >
            <Icon name="search" size={14} />
            명령 <kbd>⌘K</kbd>
          </button>
        </div>
      </header>

      <div className="v4-ws-body">
        <QuestionList
          ref={listRef}
          questions={visible}
          tab={state.tab}
          search={state.search}
          selectedId={state.selectedId}
          checkedIds={state.checkedIds}
          onTab={(tab) => dispatch({ type: "requestTab", tab })}
          onSearch={(search) => dispatch({ type: "setSearch", search })}
          onSelect={(id) => dispatch({ type: "requestSelect", id })}
          onToggleCheck={(id) => dispatch({ type: "toggleCheck", id })}
        />

        <EditPanel
          key={selected?.id ?? "empty"}
          ref={editPanelRef}
          question={selected}
          dirty={state.dirty}
          savedFlash={state.savedFlash}
          onFieldsChange={(fields) => {
            currentFieldsRef.current = fields;
            if (!state.dirty) dispatch({ type: "setDirty", dirty: true });
          }}
          onSave={(fields) => {
            if (selected) dispatch({ type: "save", id: selected.id, fields });
          }}
          onFlashDone={() => dispatch({ type: "clearFlash" })}
          onApprove={(id) => dispatch({ type: "approve", id })}
          onToggleInQuiz={(id, add) => dispatch({ type: "addToQuiz", id, add })}
          onBack={() => dispatch({ type: "setPane", pane: "list" })}
        />
      </div>

      {state.checkedIds.length > 0 && (
        <BulkActionBar
          count={state.checkedIds.length}
          tab={state.tab}
          onPoints={(points) => dispatch({ type: "bulkPoints", points })}
          onAddToQuiz={() => dispatch({ type: "bulkAddToQuiz" })}
          onDelete={() => dispatch({ type: "bulkDelete" })}
          onClear={() => dispatch({ type: "clearChecks" })}
        />
      )}

      {state.paletteOpen && (
        <CommandPalette
          onClose={() => dispatch({ type: "setPalette", open: false })}
          onCommand={(cmd) => {
            dispatch({ type: "setPalette", open: false });
            if (cmd === "go-bank") dispatch({ type: "requestTab", tab: "bank" });
            if (cmd === "go-quiz") dispatch({ type: "requestTab", tab: "quiz" });
            if (cmd === "ai-draft") generateDrafts();
          }}
        />
      )}

      {state.pendingNav && (
        <div className="v4-ws-dialog-backdrop">
          <div
            className="v4-ws-dialog"
            role="alertdialog"
            aria-label="저장되지 않은 변경"
          >
            <p>
              저장하지 않은 변경사항이 있습니다. 이동하면 변경 내용이
              사라집니다.
            </p>
            <div className="v4-ws-dialog-actions">
              <button
                type="button"
                className="primary"
                onClick={() =>
                  dispatch({
                    type: "confirmNav",
                    discard: false,
                    fields: currentFieldsRef.current ?? undefined,
                  })
                }
              >
                저장 후 이동
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: "confirmNav", discard: true })}
              >
                저장 안 하고 이동
              </button>
              <button type="button" onClick={() => dispatch({ type: "cancelNav" })}>
                취소
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
