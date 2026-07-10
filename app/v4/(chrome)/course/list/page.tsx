import V4CatalogShell from "@/components/v4/catalog/V4CatalogShell";
import CourseCard from "@/components/v4/catalog/CourseCard";
import Icon from "@/components/ui/Icon";
import { courseList } from "@/data/v4";
import "@/styles/v4/catalog.css";

export const metadata = { title: "강좌신청 | tubeLearn 4B v4 시안" };

export default function CourseListPageV4() {
  return (
    <div className="page-course-list">
      <V4CatalogShell
        title="강좌신청"
        activeCategory="전체보기"
        filters={
          <>
            <select defaultValue="all" aria-label="분류 필터">
              <option value="all">분류 전체</option>
              <option value="gmp">GMP</option>
              <option value="elearning">E-learning</option>
            </select>
            <select defaultValue="all" aria-label="신청상태 필터">
              <option value="all">신청상태 전체</option>
              <option value="open">신청기간</option>
              <option value="closed">신청마감</option>
            </select>
            <button>
              강좌명순 <Icon name="chevronDown" size={12} />
            </button>
          </>
        }
      >
        <ul className="v4-course-grid">
          {courseList.map((item) => (
            <CourseCard key={item.id} item={item} />
          ))}
        </ul>

        <nav className="paging" aria-label="페이지 이동">
          <a href="#" className="active">
            1
          </a>
          <a href="#">2</a>
          <a href="#">3</a>
          <a href="#" className="arrow" aria-label="다음 페이지">
            <Icon name="chevronRight" size={14} />
          </a>
        </nav>
      </V4CatalogShell>
    </div>
  );
}
