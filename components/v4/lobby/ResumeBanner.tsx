"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import {
  learnQueue,
  defaultResumePoint,
  RESUME_STORAGE_KEY,
  type ResumePoint,
} from "@/data/v4";

/* ① 로비의 몰입 셸 진입점 — 이탈 후 재진입 위치(resumePoint)를
   localStorage에서 읽는다(기기 로컬 mock, §1.4 이어보기 전제).
   localStorage는 외부 시스템이므로 useSyncExternalStore로 구독한다 —
   서버 스냅샷은 defaultResumePoint라 hydration mismatch가 없다. */

let cachedRaw: string | null | undefined;
let cachedPoint: ResumePoint = defaultResumePoint;

function getSnapshot(): ResumePoint {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(RESUME_STORAGE_KEY);
  } catch {
    /* 저장소 접근 불가 환경은 기본값 유지 */
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedPoint = defaultResumePoint;
    if (raw) {
      try {
        const saved = JSON.parse(raw) as ResumePoint;
        if (learnQueue.some((a) => a.id === saved.activityId)) {
          cachedPoint = saved;
        }
      } catch {
        /* 깨진 저장값은 무시 */
      }
    }
  }
  return cachedPoint;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  return () => window.removeEventListener("storage", onChange);
}

export default function ResumeBanner() {
  const resume = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => defaultResumePoint,
  );

  const index = Math.max(
    learnQueue.findIndex((a) => a.id === resume.activityId),
    0,
  );
  const activity = learnQueue[index];

  return (
    <div className="v4-resume-banner">
      <div>
        <p className="v4-resume-eyebrow">이어서 학습하기</p>
        <p className="v4-resume-title">{activity.name}</p>
        <p className="v4-resume-sub">
          활동 {learnQueue.length}개 중 {index + 1}번째 · {resume.offsetLabel}
        </p>
      </div>
      <Link href={`/v4/learn?at=${index}`} className="v4-resume-cta">
        학습 시작
        <Icon name="chevronRight" size={16} />
      </Link>
    </div>
  );
}
