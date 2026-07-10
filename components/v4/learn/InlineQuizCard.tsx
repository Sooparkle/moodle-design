"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import type { InlineQuiz } from "@/data/v4";

/* 활동 사이 인라인 확인 퀴즈 1문항 — 세그먼트 직후 저부담 인출
   연습(§1.3). v2 가이드라인이 정적 시안이라 보류했던 교수설계
   레이어의 실전 배치 지점. 오답이어도 진행은 막지 않되 근거(교안
   위치)를 알려준다. */

export default function InlineQuizCard({
  quiz,
  onNext,
}: {
  quiz: InlineQuiz;
  onNext: () => void;
}) {
  const [chosen, setChosen] = useState<"O" | "X" | null>(null);

  const correct = chosen === quiz.answer;

  return (
    <div className="v4-stage-card v4-inline-quiz">
      <p className="v4-stage-eyebrow">확인 퀴즈 · 1문항</p>
      <h2 className="v4-stage-title">방금 배운 내용을 확인해 볼까요?</h2>
      <p className="v4-quiz-text">{quiz.question}</p>

      <div className="v4-quiz-choices" role="group" aria-label="확인 퀴즈 답안">
        {(["O", "X"] as const).map((c) => (
          <button
            key={c}
            type="button"
            disabled={chosen !== null}
            className={`v4-quiz-choice ${chosen === c ? "chosen" : ""} ${
              chosen !== null && c === quiz.answer ? "answer" : ""
            }`}
            onClick={() => setChosen(c)}
            aria-pressed={chosen === c}
          >
            {c}
          </button>
        ))}
      </div>

      {chosen !== null && (
        <div className="v4-inline-result" aria-live="polite">
          <Badge tone={correct ? "success" : "danger"}>
            {correct ? "정답" : `오답 · 정답 ${quiz.answer}`}
          </Badge>
          <p>{quiz.explain}</p>
        </div>
      )}

      <div className="v4-stage-actions">
        <button
          type="button"
          className="v4-stage-complete"
          disabled={chosen === null}
          onClick={onNext}
        >
          다음으로
          <Icon name="chevronRight" size={16} />
        </button>
      </div>
    </div>
  );
}
