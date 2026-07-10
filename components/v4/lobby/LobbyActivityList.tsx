import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import { learnQueue } from "@/data/v4";

/* ① 로비 활동 목록 — 자동 진행은 몰입 셸의 기본값이지만,
   로비에서는 어떤 활동이든 직접 골라 진입할 수 있다(§1.4 절충).
   행 전체가 /v4/learn?at=i 링크. */

export default function LobbyActivityList() {
  return (
    <ol className="v4-lobby-list">
      {learnQueue.map((a, i) => (
        <li key={a.id}>
          <Link href={`/v4/learn?at=${i}`} className="v4-lobby-row">
            <span className="v4-lobby-order">{a.order}</span>
            <span className={`activity-icon ${a.kind}`}>
              <Icon
                name={a.kind === "quiz" ? "quiz" : a.kind === "doc" ? "doc" : "video"}
                size={22}
              />
            </span>
            <span className="v4-lobby-name">{a.name}</span>
            <span className="v4-lobby-duration">{a.duration}분</span>
            <span className="v4-lobby-status">
              {a.status === "done" ? (
                <span className="v4-status-done">
                  <Icon name="check" size={14} strokeWidth={2.4} />
                  완료
                </span>
              ) : (
                <Badge tone="neutral">미완료</Badge>
              )}
            </span>
            <Icon name="chevronRight" size={16} className="v4-lobby-chevron" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
