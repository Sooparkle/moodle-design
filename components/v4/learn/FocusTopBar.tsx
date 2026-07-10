"use client";

import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { learnQueue, totalDuration } from "@/data/v4";

/* 몰입 셸 상단 — 가느다란 진행바 + 차시명 + Q&A 토글 + 나가기(§1.2).
   진행률·남은 시간은 활동별 duration 합산으로 계산한다(§1.3). */

export default function FocusTopBar({
  sessionTitle,
  index,
  elapsed,
  onToggleQa,
  qaOpen,
}: {
  sessionTitle: string;
  index: number;
  elapsed: number;
  onToggleQa: () => void;
  qaOpen: boolean;
}) {
  const remaining = totalDuration - elapsed;
  const percent = Math.round((elapsed / totalDuration) * 100);

  return (
    <header className="v4-focus-topbar">
      <div
        className="v4-focus-progress"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="차시 진행률"
      >
        <span className="v4-focus-progress-fill" style={{ width: `${percent}%` }} />
      </div>

      <div className="v4-focus-topbar-row">
        <span className="v4-focus-session">{sessionTitle}</span>
        <span className="v4-focus-position" aria-live="polite">
          활동 {learnQueue.length}개 중 {index + 1}번째 · 남은 예상시간{" "}
          {remaining}분
        </span>
        <div className="v4-focus-topbar-actions">
          <button
            type="button"
            className={`v4-focus-qa-toggle ${qaOpen ? "active" : ""}`}
            onClick={onToggleQa}
            aria-pressed={qaOpen}
          >
            <Icon name="qna" size={16} />
            질문하기
          </button>
          <Link href="/v4/course/view" className="v4-focus-exit">
            나가기
            <Icon name="close" size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
