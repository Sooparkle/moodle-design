import Link from "next/link";
import Icon from "@/components/ui/Icon";
import {
  courseInfo,
  currentSession,
  curriculum,
  sessionContent,
  sessionFilters,
} from "@/data/mock";
import { ActivityRow, PageHead } from "@/components/v6/inflearn";

export const metadata = {
  title: "강의 수강 | v6 Inflearn-style Renewal",
};

export default function V6CourseViewPage() {
  return (
    <main className="v6-main">
      <div className="v6-container">
        <PageHead
          eyebrow="My Learning"
          title="내 학습 이어가기"
          desc="차시 목차, 현재 학습 콘텐츠, 진행률을 한 화면에서 확인하는 학습 대시보드입니다."
        />
        <div className="v6-chip-row" aria-label="차시 필터">
          {sessionFilters.map((item) => (
            <a href="#" key={item} className={`v6-chip ${item === "9차" ? "active" : ""}`}>
              {item}
            </a>
          ))}
        </div>
        <section className="v6-learn-layout">
          <aside className="v6-side-card">
            <h2>강의 목차</h2>
            <nav className="v6-lesson-list" aria-label="강의 목차">
              {curriculum.map((item) => (
                <a
                  href="#"
                  key={item.title}
                  className={item.title.includes("9차시") ? "active" : undefined}
                >
                  <Icon name="video" size={16} />
                  {item.title}
                </a>
              ))}
            </nav>
          </aside>
          <div>
            <section className="v6-player">
              <div className="v6-player-screen">
                <span className="v6-badge green">현재 학습</span>
                <h1>{currentSession.title}</h1>
                <div className="v6-actions">
                  <Link href="#" className="v6-btn primary">
                    학습 시작
                  </Link>
                  <Link href="/v6/quiz/view" className="v6-btn">
                    퀴즈 보기
                  </Link>
                </div>
              </div>
            </section>
            <section className="v6-section">
              <div className="v6-section-title">
                <div>
                  <h2>이번 차시 활동</h2>
                  <p>영상, 퀴즈, 문서 활동을 순서대로 완료합니다.</p>
                </div>
              </div>
              <div className="v6-activity-list">
                {currentSession.activities.map((activity) => (
                  <ActivityRow key={activity.name} activity={activity} />
                ))}
                <ActivityRow activity={currentSession.outro} />
              </div>
            </section>
            <section className="v6-panel-card v6-section">
              <h2>학습 노트</h2>
              {sessionContent.sections.map((section) => (
                <div key={section.heading} className="v6-curriculum-item">
                  <strong>{section.heading}</strong>
                  <ul>
                    {section.blocks.map((block) => (
                      <li key={block.subheading}>{block.subheading}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </div>
          <aside className="v6-side-card">
            <h3>진행 요약</h3>
            <div className="v6-progress-ring">
              <span>62%</span>
            </div>
            <ul className="v6-stat-list">
              <li>
                과정 <strong>{courseInfo.title}</strong>
              </li>
              <li>
                현재 차시 <strong>{currentSession.no}차시</strong>
              </li>
              <li>
                남은 활동 <strong>5개</strong>
              </li>
              <li>
                학습 기간 <strong>2036.06.15까지</strong>
              </li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}
