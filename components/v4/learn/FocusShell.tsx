"use client";

import { useCallback, useEffect, useState } from "react";
import FocusTopBar from "@/components/v4/learn/FocusTopBar";
import ActivityStage from "@/components/v4/learn/ActivityStage";
import TransitionCard from "@/components/v4/learn/TransitionCard";
import InlineQuizCard from "@/components/v4/learn/InlineQuizCard";
import QaPanel from "@/components/v4/ai/QaPanel";
import Icon from "@/components/ui/Icon";
import {
  learnQueue,
  inlineQuizzes,
  currentSession,
  RESUME_STORAGE_KEY,
} from "@/data/v4";

/* ① 몰입 학습 셸의 플레이리스트 상태 머신 (문서 §1.2·§1.3).
   activity(학습 중) → inlineQuiz(있으면) → transition(다음 예고+자동 진행)
   → 다음 activity … → done. 순서는 기본값일 뿐 로비에서 임의 진입이
   항상 가능하고(§1.4), 나가기 시점의 위치는 localStorage에 저장해
   재진입 시 이어보기로 쓴다. */

type Phase = "activity" | "inlineQuiz" | "transition" | "done";

export default function FocusShell({ initialIndex }: { initialIndex: number }) {
  const [index, setIndex] = useState(initialIndex);
  const [phase, setPhase] = useState<Phase>("activity");
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [qaOpen, setQaOpen] = useState(false);

  const activity = learnQueue[index];
  const next = learnQueue[index + 1];

  /* 이어보기 저장 — 몰입 셸이 맥락을 감추는 대가로 요구되는 전제(§1.4) */
  useEffect(() => {
    try {
      localStorage.setItem(
        RESUME_STORAGE_KEY,
        JSON.stringify({
          activityId: learnQueue[index].id,
          offsetLabel: "이어보기 지점",
        }),
      );
    } catch {
      /* 사생활 보호 모드 등 저장 불가 환경은 조용히 무시 */
    }
  }, [index]);

  const completeActivity = useCallback(() => {
    setCompleted((prev) => new Set(prev).add(activity.id));
    const quiz = inlineQuizzes.find((q) => q.afterActivityId === activity.id);
    if (quiz) {
      setPhase("inlineQuiz");
    } else if (next) {
      setPhase("transition");
    } else {
      setPhase("done");
    }
  }, [activity.id, next]);

  const goNext = useCallback(() => {
    if (next) {
      setIndex((i) => i + 1);
      setPhase("activity");
    } else {
      setPhase("done");
    }
  }, [next]);

  /* Q&A 근거 링크 → 교안(doc) 활동으로 전환한 뒤 해당 heading으로 스크롤.
     근거 없는 답변 금지 정책의 UI 측 절반 — 근거는 항상 원문으로
     확인 가능해야 한다(§3.2). */
  const openSource = useCallback((anchor: string) => {
    const docIndex = learnQueue.findIndex((a) => a.kind === "doc");
    if (docIndex >= 0) {
      setIndex(docIndex);
      setPhase("activity");
    }
    setTimeout(() => {
      document
        .getElementById(anchor)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }, []);

  const elapsed = learnQueue
    .slice(0, index)
    .reduce((s, a) => s + a.duration, 0);
  const inlineQuiz = inlineQuizzes.find(
    (q) => q.afterActivityId === activity.id,
  );

  return (
    <div className="v4-focus-shell">
      <FocusTopBar
        sessionTitle={currentSession.title}
        index={index}
        elapsed={elapsed}
        onToggleQa={() => setQaOpen((v) => !v)}
        qaOpen={qaOpen}
      />

      <div className="v4-focus-body">
        <main className="v4-focus-stage" aria-label="학습 콘텐츠">
          {phase === "activity" && (
            <ActivityStage
              activity={activity}
              done={completed.has(activity.id)}
              onComplete={completeActivity}
            />
          )}

          {phase === "inlineQuiz" && inlineQuiz && (
            <InlineQuizCard quiz={inlineQuiz} onNext={() => (next ? setPhase("transition") : setPhase("done"))} />
          )}

          {phase === "transition" && next && (
            <TransitionCard next={next} onGo={goNext} />
          )}

          {phase === "done" && (
            <div className="v4-focus-done">
              <span className="v4-done-icon">
                <Icon name="check" size={36} strokeWidth={2.4} />
              </span>
              <h2>{currentSession.title} 학습 완료</h2>
              <p>
                활동 {learnQueue.length}개를 모두 마쳤습니다. 수료 상태는 차시
                로비에서 확인할 수 있습니다.
              </p>
              <a href="/v4/course/view" className="v4-done-cta">
                차시 로비로 돌아가기
              </a>
            </div>
          )}
        </main>

        {qaOpen && (
          <QaPanel onClose={() => setQaOpen(false)} onOpenSource={openSource} />
        )}
      </div>
    </div>
  );
}
