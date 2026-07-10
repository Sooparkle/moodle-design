"use client";

import { useRef, useState } from "react";
import Icon, { type IconName } from "@/components/ui/Icon";
import { CategoryChips, CourseFinder } from "@/components/v6/inflearn";

const categories: { label: string; icon: IconName }[] = [
  { label: "전체", icon: "grid" },
  { label: "제조 · GMP", icon: "gear" },
  { label: "품질관리", icon: "check" },
  { label: "인허가 · 규제", icon: "doc" },
  { label: "임상 · 약효", icon: "heart" },
  { label: "안전관리", icon: "warning" },
  { label: "교육기획 · 운영", icon: "calendar" },
  { label: "E-러닝 · 온라인", icon: "video" },
  { label: "평가 · 인증", icon: "cert" },
  { label: "직무역량", icon: "group" },
  { label: "데이터 · 문서관리", icon: "folder" },
  { label: "커뮤니케이션", icon: "qna" },
];

function CategoryScroller() {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <div className="v6-category-scroll">
      <div className="v6-category-scroll-track" ref={trackRef}>
        {categories.map((item) => (
          <a
            key={item.label}
            href="#"
            className={`v6-category-item${item.label === "전체" ? " active" : ""}`}
          >
            <Icon name={item.icon} size={20} />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
      <button
        type="button"
        className="v6-category-arrow"
        aria-label="다음 카테고리"
        onClick={() => trackRef.current?.scrollBy({ left: 240, behavior: "smooth" })}
      >
        <Icon name="chevronRight" size={14} />
      </button>
    </div>
  );
}

export function CategoryExplore({ active }: { active?: string }) {
  const [version, setVersion] = useState<"v1" | "v2">("v1");

  return (
    <div className="v6-category-explore">
      <div className="v6-category-toggle" role="tablist" aria-label="카테고리 탐색 시안 비교">
        <button
          type="button"
          role="tab"
          aria-selected={version === "v1"}
          className={version === "v1" ? "active" : ""}
          onClick={() => setVersion("v1")}
        >
          v1 · 교육 찾기
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={version === "v2"}
          className={version === "v2" ? "active" : ""}
          onClick={() => setVersion("v2")}
        >
          v2 · 인프런형 스크롤
        </button>
      </div>
      {version === "v1" ? (
        <>
          <CategoryChips active={active} />
          <CourseFinder />
        </>
      ) : (
        <CategoryScroller />
      )}
    </div>
  );
}
