"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { course, courseInfo, curriculum, type CourseListItem } from "@/data/mock";

export function CourseCard({
  item,
  compact = false,
}: {
  item: CourseListItem;
  compact?: boolean;
}) {
  const [interested, setInterested] = useState(false);

  return (
    <article className="v6-course-card">
      <span className={`v6-thumb v6-thumb-${item.thumb}`}>
        <span className="v6-thumb-label">{item.category}</span>
      </span>
      <span className="v6-card-body">
        <strong className="v6-card-title">{item.title}</strong>
        <span className="v6-card-meta">
          {course.professor} · {item.sessions}개 차시{compact ? "" : ` · ${item.totalTime}`}
        </span>
        <span className="v6-card-bottom">
          <span className="v6-price">무료</span>
          <span className={`v6-badge ${item.applying ? "green" : ""}`}>
            {item.applying ? "신청 가능" : "신청 마감"}
          </span>
        </span>
      </span>
      <Link href="/v6/course/info" className="v6-card-stretched-link" aria-label={item.title} />

      <div className="v6-card-hover">
        <span className={`v6-thumb v6-thumb-${item.thumb} small`} />
        <div className="v6-card-hover-body">
          <strong>{item.title}</strong>
          <span className="v6-card-hover-meta">
            {course.professor} · {item.sessions}개 차시 · {item.totalTime}
          </span>
          <p className="v6-card-hover-desc">{courseInfo.intro}</p>
          <ul className="v6-card-hover-list">
            {curriculum.slice(0, 3).map((session) => (
              <li key={session.title}>{session.title}</li>
            ))}
          </ul>
        </div>
        <Link
          href="/v6/course/info"
          className="v6-card-hover-stretched-link"
          aria-label={`${item.title} 상세보기`}
        />
        <div className="v6-card-hover-actions">
          <button
            type="button"
            className={`v6-card-hover-btn${interested ? " active" : ""}`}
            onClick={() => setInterested((v) => !v)}
          >
            <Icon name="heart" size={14} />
            관심
          </button>
          <button type="button" className="v6-card-hover-btn primary">
            <Icon name="cart" size={14} />
            장바구니 담기
          </button>
        </div>
      </div>
    </article>
  );
}
