"use client";

import Icon from "@/components/ui/Icon";
import QuizStage from "@/components/v4/learn/QuizStage";
import { sessionContent, type V4Activity } from "@/data/v4";

/* 활동 종류별 스테이지 — 콘텐츠가 화면의 주인공(§1.2).
   video는 재생 시뮬레이션 대신 플레이스홀더 + 명시적 "학습 완료" CTA로
   정직하게 시연한다. doc(교안)은 sessionContent를 렌더하며 heading에
   앵커 id를 부여해 인라인 퀴즈·Q&A 패널의 근거 링크(§3.2) 목적지가 된다. */

export function anchorId(heading: string) {
  return `v4-anchor-${heading.split("(")[0]}`;
}

export default function ActivityStage({
  activity,
  done,
  onComplete,
}: {
  activity: V4Activity;
  done: boolean;
  onComplete: () => void;
}) {
  if (activity.kind === "quiz") {
    return <QuizStage activity={activity} onComplete={onComplete} />;
  }

  return (
    <div className="v4-stage-card">
      <p className="v4-stage-eyebrow">
        {activity.order}. {activity.kind === "video" ? "영상" : "교안"} ·{" "}
        {activity.duration}분
      </p>
      <h2 className="v4-stage-title">{activity.name}</h2>

      {activity.kind === "video" ? (
        <div className="v4-video-placeholder" aria-label="영상 플레이어 자리">
          <Icon name="video" size={48} />
          <p>{activity.summary}</p>
          <span className="v4-video-note">
            프로토타입 — 실제 영상 대신 플레이스홀더입니다
          </span>
        </div>
      ) : (
        <div className="v4-doc-content">
          <ol className="content-sections">
            {sessionContent.sections.map((section) => (
              <li key={section.heading}>
                <h3 id={anchorId(section.heading)}>{section.heading}</h3>
                {section.blocks.map((block) => (
                  <div key={block.subheading} className="content-block">
                    <h4>{block.subheading}</h4>
                    <ul>
                      {block.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="v4-stage-actions">
        <button type="button" className="v4-stage-complete" onClick={onComplete}>
          {done ? "다시 완료하고 다음으로" : "학습 완료"}
          <Icon name="chevronRight" size={16} />
        </button>
      </div>
    </div>
  );
}
