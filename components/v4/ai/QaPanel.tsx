"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import {
  qaScenarios,
  qaFallback,
  qaSuggestions,
  AI_CAVEAT,
  type ChatMessage,
} from "@/data/v4";

/* ③-2 학습 중 컨텍스트 Q&A 패널 — 현재 차시 교안 텍스트를 근거로만
   답하고, 근거가 없으면 거절한다(§3.2·§3.3 근거 강제). 백엔드 없는
   목업이므로 키워드 매칭으로 canned 답변을 돌려주는 시늉만 한다.
   근거 링크를 누르면 교안 원문 위치로 이동한다. */

function matchAnswer(input: string): ChatMessage[] {
  const lower = input.toLowerCase();
  const hit = qaScenarios.find((s) =>
    s.triggers.some((t) => lower.includes(t.toLowerCase())),
  );
  return hit ? hit.thread : [qaFallback];
}

export default function QaPanel({
  onClose,
  onOpenSource,
}: {
  onClose: () => void;
  onOpenSource: (anchor: string) => void;
}) {
  const [thread, setThread] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [thread, thinking]);

  const ask = (question: string) => {
    const q = question.trim();
    if (!q || thinking) return;
    setThread((prev) => [...prev, { role: "user", text: q }]);
    setInput("");
    setThinking(true);
    /* mock latency — 실제 가치는 백엔드에 있음을 팀이 공유해야 한다(§3.3) */
    setTimeout(() => {
      setThread((prev) => [...prev, ...matchAnswer(q)]);
      setThinking(false);
    }, 600);
  };

  return (
    <aside
      className="v4-qa-panel"
      role="dialog"
      aria-label="교안 근거 질문하기"
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
    >
      <div className="v4-qa-head">
        <strong>
          <Icon name="qna" size={16} />
          교안에 질문하기
        </strong>
        <button type="button" onClick={onClose} aria-label="패널 닫기">
          <Icon name="close" size={16} />
        </button>
      </div>

      <p className="v4-qa-scope">
        이 패널은 <strong>현재 차시 교안에 있는 내용만</strong> 근거로
        답합니다. 근거가 없으면 답변을 거절합니다.
      </p>

      <div className="v4-qa-thread" ref={listRef}>
        {thread.length === 0 && (
          <div className="v4-qa-suggestions">
            <p>이런 걸 물어볼 수 있어요</p>
            {qaSuggestions.map((s) => (
              <button key={s} type="button" onClick={() => ask(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        {thread.map((m, i) => (
          <div key={i} className={`v4-qa-msg ${m.role} ${m.refusal ? "refusal" : ""}`}>
            <p>{m.text}</p>
            {m.sourceRef && (
              <button
                type="button"
                className="v4-qa-source"
                onClick={() => onOpenSource(m.sourceRef!.anchor)}
              >
                <Icon name="doc" size={14} />
                {m.sourceRef.label}
              </button>
            )}
          </div>
        ))}

        {thinking && (
          <div className="v4-qa-msg assistant thinking" aria-live="polite">
            <p>교안에서 근거를 찾는 중…</p>
          </div>
        )}
      </div>

      <form
        className="v4-qa-input"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          placeholder="교안 내용에 대해 질문하기"
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" disabled={!input.trim() || thinking}>
          질문
        </button>
      </form>

      <p className="v4-ai-caveat">{AI_CAVEAT}</p>
    </aside>
  );
}
