import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import type { Activity } from "@/data/mock";

/* 활동 행 — 완료 상태는 semantic 토큰 배지로 표시.
   done: success subtle+strong / todo: 중립 / manual: '완료로 표시' 버튼 */

export default function ActivityItem({ activity }: { activity: Activity }) {
  return (
    <div className="activity-item">
      <span className={`activity-icon ${activity.icon}`}>
        <Icon name={activity.icon === "quiz" ? "quiz" : activity.icon === "doc" ? "doc" : "video"} size={22} />
      </span>
      <a href="#" className="activity-name">
        {activity.name}
      </a>
      <span className="activity-state">
        {activity.status === "done" && (
          <Badge tone="success">
            <Icon name="check" size={12} strokeWidth={2.4} />
            완료
          </Badge>
        )}
        {activity.status === "todo" && <Badge tone="neutral">미완료</Badge>}
        {activity.status === "manual" && (
          <button className="btn-mark-done">완료로 표시</button>
        )}
      </span>
    </div>
  );
}
