"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import {
  aiSearchScenarios,
  aiSearchFallback,
  completionStatus,
  AI_CAVEAT,
} from "@/data/v4";

/* ③-1 자연어 탐색 — 헤더 검색창을 키워드 매칭이 아니라 질문을 받는
   입력으로(§3.2-1). 이수현황(completionStatus) mock을 데이터 소스로
   canned 답변 + 강좌 카드를 보여준다. 답이 틀려도 강좌 목록이 같이
   떠서 복구 가능한, 세 삽입 지점 중 리스크가 가장 낮은 지점(§3.3). */

interface SearchResult {
  answer: string;
  courseIds: number[];
  fallback: boolean;
}

function matchSearch(input: string): SearchResult {
  const lower = input.toLowerCase();
  const hit = aiSearchScenarios.find((s) =>
    s.keywords.some((k) => lower.includes(k.toLowerCase())),
  );
  return hit
    ? { answer: hit.answer, courseIds: hit.courseIds, fallback: false }
    : { ...aiSearchFallback, fallback: true };
}

export default function AiSearch() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<SearchResult | null>(null);
  const [thinking, setThinking] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* 바깥 클릭으로 결과 패널 닫기 */
  useEffect(() => {
    if (!result) return;
    const handler = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setResult(null);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [result]);

  const ask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || thinking) return;
    setThinking(true);
    setResult(null);
    setTimeout(() => {
      setResult(matchSearch(input));
      setThinking(false);
    }, 500);
  };

  const close = () => {
    setResult(null);
    inputRef.current?.focus();
  };

  return (
    <div
      className="header-search v4-ai-search"
      ref={rootRef}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <form onSubmit={ask}>
        <input
          ref={inputRef}
          type="text"
          value={input}
          placeholder="질문해 보세요 — 예: 올해 안에 꼭 들어야 하는 교육이 뭐야?"
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" aria-label="질문하기" disabled={thinking}>
          <Icon name="search" size={20} strokeWidth={2} />
        </button>
      </form>

      {thinking && (
        <div className="v4-ai-search-panel" aria-live="polite">
          <p className="v4-ai-thinking">이수현황에서 답을 찾는 중…</p>
        </div>
      )}

      {result && (
        <div className="v4-ai-search-panel" role="dialog" aria-label="AI 검색 결과">
          <div className="v4-ai-search-head">
            <strong>AI 답변</strong>
            <button type="button" onClick={close} aria-label="결과 닫기">
              <Icon name="close" size={14} />
            </button>
          </div>

          <p className={`v4-ai-answer ${result.fallback ? "fallback" : ""}`}>
            {result.answer}
          </p>

          <ul className="v4-ai-courses">
            {result.courseIds.map((id) => {
              const c = completionStatus.find((s) => s.courseId === id);
              if (!c) return null;
              return (
                <li key={id}>
                  <Link href="/v4/course/view" className="v4-ai-course-card">
                    <span className="v4-ai-course-top">
                      {c.required && <Badge tone="danger">법정의무</Badge>}
                      <Badge
                        tone={
                          c.status === "완료"
                            ? "success"
                            : c.status === "진행중"
                              ? "info"
                              : "neutral"
                        }
                      >
                        {c.status}
                      </Badge>
                      <span className="v4-ai-course-deadline">
                        ~{c.deadline}
                      </span>
                    </span>
                    <span className="v4-ai-course-title">{c.title}</span>
                    <span className="v4-ai-course-progress">
                      <span
                        className="v4-ai-course-progress-fill"
                        style={{ width: `${c.progress}%` }}
                      />
                    </span>
                    <span className="v4-ai-course-percent">
                      진도 {c.progress}%
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="v4-ai-caveat">{AI_CAVEAT}</p>
        </div>
      )}
    </div>
  );
}
