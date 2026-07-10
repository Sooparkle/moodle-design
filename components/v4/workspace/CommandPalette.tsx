"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";

/* ⌘K 커맨드 팔레트 — 반복 작업의 가속 수단(§2.3). 정적 시안이라
   실제로 동작하는 명령(탭 전환·AI 초안)과 UI 시연용 명령이 섞여 있다. */

export type PaletteCommand = "go-quiz" | "go-bank" | "ai-draft" | "noop";

const commands: { id: PaletteCommand; label: string; hint: string }[] = [
  { id: "go-quiz", label: "퀴즈 문항 탭으로 이동", hint: "이동" },
  { id: "go-bank", label: "질문 은행 탭으로 이동", hint: "이동" },
  { id: "ai-draft", label: "이 차시 교안으로 OX 문항 3개 초안", hint: "AI" },
  { id: "noop", label: "새 OX 문항 만들기", hint: "시연용" },
  { id: "noop", label: "9차시로 이동", hint: "시연용" },
];

export default function CommandPalette({
  onClose,
  onCommand,
}: {
  onClose: () => void;
  onCommand: (cmd: PaletteCommand) => void;
}) {
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filtered = useMemo(
    () => commands.filter((c) => c.label.includes(query.trim())),
    [query],
  );

  return (
    <div className="v4-ws-palette-backdrop" onClick={onClose}>
      <div
        className="v4-ws-palette"
        role="dialog"
        aria-label="명령 팔레트"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setCursor((c) => Math.min(c + 1, filtered.length - 1));
          }
          if (e.key === "ArrowUp") {
            e.preventDefault();
            setCursor((c) => Math.max(c - 1, 0));
          }
          if (e.key === "Enter" && filtered[cursor]) {
            onCommand(filtered[cursor].id);
          }
        }}
      >
        <div className="v4-ws-palette-input">
          <Icon name="search" size={16} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            placeholder="명령 입력…  (예: 초안, 은행)"
            onChange={(e) => {
              setQuery(e.target.value);
              setCursor(0);
            }}
          />
          <kbd>Esc</kbd>
        </div>
        <ul>
          {filtered.map((c, i) => (
            <li key={c.label}>
              <button
                type="button"
                className={i === cursor ? "active" : ""}
                onMouseEnter={() => setCursor(i)}
                onClick={() => onCommand(c.id)}
              >
                {c.label}
                <span className="v4-ws-palette-hint-tag">{c.hint}</span>
              </button>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="v4-ws-palette-empty">일치하는 명령이 없습니다</li>
          )}
        </ul>
      </div>
    </div>
  );
}
