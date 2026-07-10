"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import type { V4Activity } from "@/data/v4";

/* 활동 사이 전환 카드 — 플레이리스트 자동 진행(§1.3).
   자동 이동은 기본값이지만 카운트다운 취소를 항상 제공한다(§1.4 절충). */

const COUNTDOWN_SECONDS = 5;

export default function TransitionCard({
  next,
  onGo,
}: {
  next: V4Activity;
  onGo: () => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_SECONDS);
  const [cancelled, setCancelled] = useState(false);

  useEffect(() => {
    if (cancelled) return;
    if (secondsLeft <= 0) {
      onGo();
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft, cancelled, onGo]);

  return (
    <div className="v4-stage-card v4-transition-card">
      <p className="v4-stage-eyebrow">다음 활동</p>
      <h2 className="v4-stage-title">
        다음: {next.name}
        <Icon name="chevronRight" size={22} />
      </h2>
      <p className="v4-transition-summary">{next.summary}</p>
      <p className="v4-transition-meta">
        {next.kind === "video" ? "영상" : next.kind === "quiz" ? "퀴즈" : "교안"}{" "}
        · {next.duration}분
      </p>

      <div className="v4-stage-actions">
        <button type="button" className="v4-stage-complete" onClick={onGo}>
          바로 시작
          <Icon name="chevronRight" size={16} />
        </button>
        {!cancelled ? (
          <button
            type="button"
            className="v4-transition-cancel"
            onClick={() => setCancelled(true)}
          >
            자동 이동 취소 ({secondsLeft}초)
          </button>
        ) : (
          <span className="v4-transition-paused" aria-live="polite">
            자동 이동이 취소되었습니다. 준비되면 바로 시작을 누르세요.
          </span>
        )}
      </div>
    </div>
  );
}
