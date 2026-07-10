"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import type { WsTab } from "@/components/v4/workspace/WorkspaceApp";

/* 선택 시 하단에 떠오르는 일괄 작업 바 — 지금 UI의 "여러 항목 선택"
   버튼에 없던 이후 동선을 완성한다(§2.3). 삭제는 2단계 확인. */

export default function BulkActionBar({
  count,
  tab,
  onPoints,
  onAddToQuiz,
  onDelete,
  onClear,
}: {
  count: number;
  tab: WsTab;
  onPoints: (points: number) => void;
  onAddToQuiz: () => void;
  onDelete: () => void;
  onClear: () => void;
}) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  return (
    <div className="v4-ws-bulkbar" role="toolbar" aria-label="일괄 작업">
      <span className="v4-ws-bulk-count">{count}개 선택됨</span>

      <label className="v4-ws-bulk-points">
        배점 일괄 변경
        <select
          defaultValue=""
          onChange={(e) => {
            if (e.target.value) onPoints(Number(e.target.value));
            e.target.value = "";
          }}
        >
          <option value="" disabled>
            선택
          </option>
          <option value="5">5점</option>
          <option value="10">10점</option>
          <option value="20">20점</option>
        </select>
      </label>

      {tab === "bank" && (
        <button type="button" onClick={onAddToQuiz}>
          퀴즈에 추가 →
        </button>
      )}

      {!confirmingDelete ? (
        <button
          type="button"
          className="danger"
          onClick={() => setConfirmingDelete(true)}
        >
          <Icon name="trash" size={14} />
          삭제
        </button>
      ) : (
        <span className="v4-ws-bulk-confirm">
          정말 삭제할까요?
          <button
            type="button"
            className="danger"
            onClick={() => {
              setConfirmingDelete(false);
              onDelete();
            }}
          >
            삭제 확정
          </button>
          <button type="button" onClick={() => setConfirmingDelete(false)}>
            취소
          </button>
        </span>
      )}

      <button type="button" className="v4-ws-bulk-clear" onClick={onClear}>
        선택 해제
      </button>
    </div>
  );
}
