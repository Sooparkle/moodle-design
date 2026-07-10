import Link from "next/link";
import type { CourseListItem } from "@/data/v4";

/* v4 카탈로그 카드 — AiSearch 결과 카드(v4-ai-course-card)와 같은
   시각 언어(테두리+hover navy+상태 배지)를 재사용해 v4 전반에서
   "카드"가 일관되게 보이도록 한다. mock에 강좌가 하나뿐이므로
   모든 카드가 같은 상세로 연결된다(프로토타입 한계, §7 참고). */

export default function CourseCard({ item }: { item: CourseListItem }) {
  return (
    <li className="v4-course-card">
      <Link href="/v4/course/info" className="v4-course-card-link">
        <div className="v4-course-card-media">
          <span className={`thumb thumb-${item.thumb}`} />
          <span className="v4-course-card-classify">{item.category}</span>
          <span
            className={`v4-course-card-apply ${item.applying ? "open" : "closed"}`}
          >
            {item.applying ? "신청기간" : "신청마감"}
          </span>
        </div>
        <div className="v4-course-card-body">
          <p className="v4-course-card-title">{item.title}</p>
          <ul className="v4-course-card-meta">
            <li>
              <span>신청기간</span>
              <em>
                {item.applyPeriod[0]} – {item.applyPeriod[1]}
              </em>
            </li>
            <li>
              <span>수강기간</span>
              <em>
                {item.studyPeriod[0]} – {item.studyPeriod[1]}
              </em>
            </li>
            <li>
              <span>총 학습시간</span>
              <em>
                {item.totalTime} · 총 {item.sessions}차시
              </em>
            </li>
          </ul>
        </div>
      </Link>
    </li>
  );
}
