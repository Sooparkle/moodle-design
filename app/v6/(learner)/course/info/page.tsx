import { courseInfo } from "@/data/mock";
import {
  CourseHero,
  CurriculumList,
  EnrollCard,
} from "@/components/v6/inflearn";

export const metadata = {
  title: "강의 상세 | v6 Inflearn-style Renewal",
};

export default function V6CourseInfoPage() {
  return (
    <main className="v6-main">
      <div className="v6-container">
        <div className="v6-detail-layout">
          <div>
            <CourseHero />
            <nav className="v6-tabs" aria-label="강의 상세 탭">
              <a className="v6-tab active" href="#intro">
                강의 소개
              </a>
              <a className="v6-tab" href="#curriculum">
                커리큘럼
              </a>
              <a className="v6-tab" href="#book">
                교재 정보
              </a>
            </nav>
            <section className="v6-panel-card" id="intro">
              <h2>강의 소개</h2>
              <p>{courseInfo.intro}</p>
              <p>
                제조 및 품질 관리 기준을 실무 흐름에 맞춰 이해하고, 변경관리와
                자율점검까지 연결해 학습하는 과정입니다.
              </p>
            </section>
            <section className="v6-panel-card v6-section" id="curriculum">
              <h2>커리큘럼</h2>
              <CurriculumList />
            </section>
            <section className="v6-panel-card v6-section" id="book">
              <h2>교재 정보</h2>
              <p>{courseInfo.bookInfo}</p>
            </section>
          </div>
          <EnrollCard />
        </div>
      </div>
    </main>
  );
}
