import DetailShell from "@/components/v2/shell/DetailShell";
import InfoBoard from "@/components/lecture/InfoBoard";
import TabNav from "@/components/lecture/TabNav";
import ActivityItem from "@/components/v2/lecture/ActivityItem";
import Icon from "@/components/ui/Icon";
import {
  sessionFilters,
  currentSession,
  sessionContent,
  courseViewTabs,
} from "@/data/mock";
import "@/styles/pages/course-view.css";

export const metadata = { title: "강의실 | tubeLearn 4B v2 시안" };

/* Khan Academy형 "이어서 학습하기" 진입점(§4.3) — 신규 mock 없이
   currentSession(진행 중 차시)과 그 첫 미완료 활동을 재사용한다. */
const nextActivity = currentSession.activities.find((a) => a.status !== "done");

export default function CourseViewPageV2() {
  return (
    <div className="page-course-view">
      <DetailShell>
        <div className="v2-resume-banner">
          <div>
            <p className="v2-resume-eyebrow">이어서 학습하기</p>
            <p className="v2-resume-title">{currentSession.title}</p>
            {nextActivity && (
              <p className="v2-resume-sub">다음 학습: {nextActivity.name}</p>
            )}
          </div>
          <a href="#" className="v2-resume-cta">
            계속 학습하기
            <Icon name="chevronRight" size={16} />
          </a>
        </div>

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
