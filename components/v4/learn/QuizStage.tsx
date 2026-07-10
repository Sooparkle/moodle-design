"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import { workspaceQuestions, type V4Activity } from "@/data/v4";

/* 퀴즈 스테이지 — 기존 quiz/view 화면이 몰입 플로우 안으로 흡수된
   자리(문서 §1). 현재 퀴즈에 담긴 OX 문항을 풀고 제출하면 결과를
   보여준 뒤 다음 활동으로 넘어간다. 전부 로컬 상태(mock). */

const questions = workspaceQuestions.filter((q) => q.inQuiz);

export default function QuizStage({
  activity,
  onComplete,
}: {
  activity: V4Activity;
  onComplete: () => void;
}) {
  const [answers, setAnswers] = useState<Record<string, "O" | "X">>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = questions.every((q) => answers[q.id]);
  const score = questions.filter((q) => answers[q.id] === q.answer).length;

  return (
    <div className="v4-stage-card">
      <p className="v4-stage-eyebrow">
        {activity.order}. 퀴즈 · {activity.duration}분
      </p>
      <h2 className="v4-stage-title">{activity.name}</h2>
      <p className="v4-quiz-desc">{activity.summary}</p>

      <ol className="v4-quiz-list">
        {questions.map((q, i) => {
          const chosen = answers[q.id];
          const correct = submitted && chosen === q.answer;
          return (
            <li key={q.id} className="v4-quiz-item">
              <p className="v4-quiz-text">
                <span className="v4-quiz-no">{i + 1}</span>
                {q.fullText}
              </p>
              <div className="v4-quiz-choices" role="group" aria-label={`${i + 1}번 문항 답안`}>
                {q.choices.map((c) => (
                  <button
                    key={c}
                    type="button"
                    disabled={submitted}
                    className={`v4-quiz-choice ${chosen === c ? "chosen" : ""} ${
                      submitted && c === q.answer ? "answer" : ""
                    }`}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: c }))
                    }
                    aria-pressed={chosen === c}
                  >
                    {c}
                  </button>
                ))}
                {submitted && (
                  <Badge tone={correct ? "success" : "danger"}>
                    {correct ? "정답" : `오답 · 정답 ${q.answer}`}
                  </Badge>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="v4-stage-actions">
        {!submitted ? (
          <button
            type="button"
            className="v4-stage-complete"
            disabled={!allAnswered}
            onClick={() => setSubmitted(true)}
          >
            제출하기
          </button>
        ) : (
          <>
            <p className="v4-quiz-score" aria-live="polite">
              {questions.length}문항 중 {score}문항 정답
            </p>
            <button type="button" className="v4-stage-complete" onClick={onComplete}>
              다음으로
              <Icon name="chevronRight" size={16} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
