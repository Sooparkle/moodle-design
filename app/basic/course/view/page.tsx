import DetailShell from "@/components/shell/DetailShell";
import InfoBoard from "@/components/lecture/InfoBoard";
import TabNav from "@/components/lecture/TabNav";
import ActivityItem from "@/components/lecture/ActivityItem";
import {
  sessionFilters,
  currentSession,
  sessionContent,
  courseViewTabs,
} from "@/data/mock";
import "@/styles/pages/course-view.css";

export const metadata = { title: "강의실 | tubeLearn 4B 리뉴얼 시안" };

export default function CourseViewPage() {
  return (
    <div className="page-course-view">
      <DetailShell>
        <div className="tubeweek-section-filter" role="group" aria-label="차시 필터">
          {sessionFilters.map((f) => (
            <button
              key={f}
              className={`tubeweek-filter-btn ${f === "9차" ? "active" : ""}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="tabs-row">
          <TabNav tabs={courseViewTabs} active="강좌" />
          <span className="manage-toggle">
            강의 관리 켜기
            <span className="toggle-pill" />
          </span>
        </div>

        <InfoBoard className="course-board">
          <h2 className="session-title">{currentSession.title}</h2>

          <div className="activity-list">
            {currentSession.activities.map((a) => (
              <ActivityItem key={a.name} activity={a} />
            ))}
          </div>

          <div className="session-content">
            <ol className="content-sections">
              {sessionContent.sections.map((section) => (
                <li key={section.heading}>
                  <h3>{section.heading}</h3>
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

          <div className="activity-list">
            <ActivityItem activity={currentSession.outro} />
          </div>
        </InfoBoard>
      </DetailShell>
    </div>
  );
}
