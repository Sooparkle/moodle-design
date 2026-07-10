"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import type { WorkspaceQuestion } from "@/data/v4";

/* 우측 편집 패널 — 페이지 이동 없는 in-place 편집(§2.2).
   저장은 명시적 버튼으로만(§2.2, v2 §3.5). AI 초안은 근거(sourceRef)를
   보여주고 사람 승인 후에만 "준비됨"이 된다(§3.3 승인 게이트). */

export interface EditableFields {
  name: string;
  fullText: string;
  answer: "O" | "X";
  points: number;
}

export default function EditPanel({
  ref,
  question,
  dirty,
  savedFlash,
  onFieldsChange,
  onSave,
  onFlashDone,
  onApprove,
  onToggleInQuiz,
  onBack,
}: {
  ref?: React.Ref<HTMLDivElement>;
  question: WorkspaceQuestion | null;
  dirty: boolean;
  savedFlash: boolean;
  onFieldsChange: (fields: EditableFields) => void;
  onSave: (fields: EditableFields) => void;
  onFlashDone: () => void;
  onApprove: (id: string) => void;
  onToggleInQuiz: (id: string, add: boolean) => void;
  onBack: () => void;
}) {
  /* 선택 문항이 바뀌면 부모가 key(question.id)로 리마운트하므로
     초기값만 잡으면 된다 — effect 리셋 불필요 */
  const [fields, setFields] = useState<EditableFields | null>(
    question
      ? {
          name: question.name,
          fullText: question.fullText,
          answer: question.answer,
          points: question.points,
        }
      : null,
  );

  useEffect(() => {
    if (!savedFlash) return;
    const t = setTimeout(onFlashDone, 1800);
    return () => clearTimeout(t);
  }, [savedFlash, onFlashDone]);

  if (!question || !fields) {
    return (
      <div className="v4-ws-edit v4-ws-edit-empty" ref={ref}>
        <p>좌측 목록에서 문항을 선택하세요.</p>
      </div>
    );
  }

  const update = (patch: Partial<EditableFields>) => {
    const next = { ...fields, ...patch };
    setFields(next);
    onFieldsChange(next);
  };

  return (
    <div className="v4-ws-edit" ref={ref} aria-label="문항 편집 패널">
      <div className="v4-ws-edit-head">
        <button type="button" className="v4-ws-back-to-list" onClick={onBack}>
          <Icon name="chevronLeft" size={14} />
          목록
        </button>
        <span className="v4-ws-edit-title">
          문항 {question.no}
          <Badge tone={question.status === "draft" ? "warning" : "success"}>
            {question.status === "draft" ? "초안" : "준비됨"}
          </Badge>
          {question.origin === "ai" && (
            <Badge tone="info">AI 생성</Badge>
          )}
        </span>
        <div className="v4-ws-edit-meta">
          {question.version} · {question.createdBy} · {question.createdAt}
        </div>
      </div>

      {question.status === "draft" && question.sourceRef && (
        <div className="v4-ws-draft-notice">
          <p className="v4-ws-draft-label">
            <Icon name="warning" size={14} />
            AI가 생성한 초안입니다. 교안 근거를 검토하고 승인해야 퀴즈에 담을
            수 있습니다.
          </p>
          <blockquote>
            <strong>{question.sourceRef.label}</strong>
            <p>&ldquo;{question.sourceRef.excerpt}&rdquo;</p>
          </blockquote>
          <button
            type="button"
            className="v4-ws-approve"
            onClick={() => onApprove(question.id)}
          >
            <Icon name="check" size={14} strokeWidth={2.4} />
            검토 완료 — 준비됨으로 승인
          </button>
        </div>
      )}

      <div className="v4-ws-fields">
        <label>
          문항 이름
          <input
            type="text"
            value={fields.name}
            onChange={(e) => update({ name: e.target.value })}
          />
        </label>

        <label>
          문항 전문
          <textarea
            rows={4}
            value={fields.fullText}
            onChange={(e) => update({ fullText: e.target.value })}
          />
        </label>

        <div className="v4-ws-field-row">
          <fieldset>
            <legend>정답</legend>
            {(["O", "X"] as const).map((c) => (
              <label key={c} className="v4-ws-radio">
                <input
                  type="radio"
                  name="answer"
                  checked={fields.answer === c}
                  onChange={() => update({ answer: c })}
                />
                {c}
              </label>
            ))}
          </fieldset>

          <label className="v4-ws-points-field">
            배점
            <input
              type="number"
              min={0}
              step={5}
              value={fields.points}
              onChange={(e) => update({ points: Number(e.target.value) })}
            />
          </label>
        </div>
      </div>

      <div className="v4-ws-edit-actions">
        <button
          type="button"
          className="v4-ws-save"
          disabled={!dirty}
          onClick={() => onSave(fields)}
        >
          저장
        </button>
        {savedFlash && (
          <span className="v4-ws-saved" aria-live="polite">
            <Icon name="check" size={14} strokeWidth={2.4} />
            저장됨
          </span>
        )}
        {question.status === "ready" &&
          (question.inQuiz ? (
            <button
              type="button"
              className="v4-ws-quiz-toggle"
              onClick={() => onToggleInQuiz(question.id, false)}
            >
              퀴즈에서 제거
            </button>
          ) : (
            <button
              type="button"
              className="v4-ws-quiz-toggle add"
              onClick={() => onToggleInQuiz(question.id, true)}
            >
              퀴즈에 추가 →
            </button>
          ))}
        {dirty && (
          <span className="v4-ws-dirty-hint">저장되지 않은 변경</span>
        )}
      </div>
    </div>
  );
}
