import type { CourseListItem } from "@/data/mock";

/* v2 목록 카드 — basic의 .course-item은 썸네일에만 링크가 걸려 있어
   NN/g 카드 4속성(카드 전체가 클릭 영역)을 위반한다. v2는 stretched-link
   기법(.v2-card-link::after)으로 카드 전체를 하나의 클릭 영역으로 만든다
   (docs/design_guideline_v2.md §3.1). */

export default function CourseCard({ item }: { item: CourseListItem }) {
  return (
    <li className="v2-course-card">
      <a href="#" className="v2-card-link" aria-label={item.title} />
      <div className="v2-card-media">
        <span className={`thumb thumb-${item.thumb}`} />
        <span className="classify">{item.category}</span>
        <span className={`application ${item.applying ? "active" : ""}`}>
          {item.applying ? "신청기간" : "신청마감"}
        </span>
      </div>
      <div className="v2-card-body">
        <p className="v2-card-title">{item.title}</p>
        <ul className="v2-card-meta">
          <li>
            <span>신청기간</span>
            <em>
              {item.applyPeriod[0]} -<br />
              {item.applyPeriod[1]}
            </em>
          </li>
          <li>
            <span>수강기간</span>
            <em>
              {item.studyPeriod[0]} -<br />
              {item.studyPeriod[1]}
            </em>
          </li>
          <li>
            <span>총 학습시간</span>
            <em>
              {item.totalTime} 총 {item.sessions}차시
            </em>
          </li>
        </ul>
      </div>
    </li>
  );
}
