import { courseList } from "@/data/mock";
import { PageHead } from "@/components/v6/inflearn";
import { CategoryExplore } from "@/components/v6/CategoryExplore";
import { CourseCard } from "@/components/v6/CourseCard";

export const metadata = {
  title: "강의 목록 | v6 Inflearn-style Renewal",
};

export default function V6CourseListPage() {
  return (
    <main className="v6-main">
      <div className="v6-container">
        <PageHead
          eyebrow="Course Catalog"
          title="필요한 GMP 강의를 빠르게 찾기"
          desc="카테고리, 신청 상태, 키워드를 먼저 고르고 카드에서 강의 정보를 비교하는 목록 화면입니다."
        />
        <CategoryExplore active="신청 가능" />
        <section className="v6-filterbar">
          <h2>전체 강의 {courseList.length}개</h2>
          <div className="v6-filter-controls">
            <input className="v6-input" placeholder="강의명 검색" />
            <select className="v6-select" defaultValue="open" aria-label="신청 상태">
              <option value="open">신청 가능</option>
              <option value="all">전체 상태</option>
              <option value="closed">신청 마감</option>
            </select>
            <select className="v6-select" defaultValue="popular" aria-label="정렬">
              <option value="popular">인기순</option>
              <option value="recent">최신순</option>
              <option value="time">학습시간순</option>
            </select>
          </div>
        </section>
        <section className="v6-course-grid three" aria-label="강의 목록">
          {courseList.map((item) => (
            <CourseCard key={item.id} item={item} />
          ))}
        </section>
      </div>
    </main>
  );
}
