import Icon from "@/components/ui/Icon";
import Badge from "@/components/ui/Badge";
import type { Activity } from "@/data/mock";

/* v2 활동 행 — GOV.UK task list 패턴 재현.
   - 행 전체가 클릭 영역(stretched-link, .v2-task-link::after)이 되도록 하되,
     "완료로 표시" 버튼은 z-index로 그 위에 올려 독립적으로 클릭 가능하게 둔다.
   - 완료 상태는 배경 있는 배지 대신 절제된 텍스트+아이콘으로 표시해
     미완료 항목에 시선이 가도록 한다(GOV.UK 2023 개정 규칙).
   - 미완료는 눈에 띄는 배지로 유지해 다음 행동을 명확히 한다.
   (docs/design_guideline_v2.md §3.2) */

export default function ActivityItem({ activity }: { activity: Activity }) {
  return (
    <div className="v2-task-row">
      <span className={`activity-icon ${activity.icon}`}>
        <Icon name={activity.icon === "quiz" ? "quiz" : activity.icon === "doc" ? "doc" : "video"} size={22} />
      </span>
      <a href="#" className="v2-task-link">
        {activity.name}
      </a>
      <span className="v2-task-status">
        {activity.status === "done" && (
          <span className="v2-status-done">
            <Icon name="check" size={14} strokeWidth={2.4} />
            완료
          </span>
        )}
        {activity.status === "todo" && <Badge tone="neutral">미완료</Badge>}
      </span>
      {activity.status === "manual" && (
        <button className="v2-task-action">완료로 표시</button>
      )}
    </div>
  );
}
