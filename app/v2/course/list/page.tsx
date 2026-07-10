import CatalogShell from "@/components/v2/shell/CatalogShell";
import CourseCard from "@/components/v2/course/CourseCard";
import Icon from "@/components/ui/Icon";
import { courseList } from "@/data/mock";

export const metadata = { title: "강좌신청 | tubeLearn 4B v2 시안" };

export default function CourseListPageV2() {
  return (
    <div className="page-course-list">
      <CatalogShell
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
            <select defaultValue="all" aria-label="차시수 필터">
              <option value="all">차시수 전체</option>
              <option value="short">5차시 이하</option>
              <option value="long">6차시 이상</option>
            </select>
            <button>
              강좌명순 <Icon name="chevronDown" size={12} />
            </button>
          </>
        }
      >
        <ul className="v2-course-list">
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
      </CatalogShell>
    </div>
  );
}
