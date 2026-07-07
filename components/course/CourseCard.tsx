import type { CourseListItem } from "@/data/mock";

/* 목록 카드 (.course_item 재현)
   분류 배지: 좌상단 / 신청상태 배지: 좌하단
   신청기간(모집중) = 브랜드 CTA 주황, 신청마감 = 중립 회색 */

export default function CourseCard({ item }: { item: CourseListItem }) {
  return (
    <li className="course-item">
      <div className="course-img">
        <a href="#" aria-label={item.title}>
          <span className={`thumb thumb-${item.thumb}`} />
        </a>
        <span className="classify">{item.category}</span>
        <span className={`application ${item.applying ? "active" : ""}`}>
          {item.applying ? "신청기간" : "신청마감"}
        </span>
      </div>
      <div className="course-cont">
        <p className="course-title">
          <a href="#">{item.title}</a>
        </p>
        <ul className="course-info">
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
