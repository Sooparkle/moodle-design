import CatalogShell from "@/components/shell/CatalogShell";
import CourseCard from "@/components/course/CourseCard";
import Icon from "@/components/ui/Icon";
import { courseList } from "@/data/mock";
import "@/styles/pages/course-list.css";

export const metadata = { title: "강좌신청 | tubeLearn 4B 리뉴얼 시안" };

export default function CourseListPage() {
  return (
    <div className="page-course-list">
      <CatalogShell title="강좌신청" activeCategory="전체보기">
        <div className="arrange-top">
          <select className="search-select" defaultValue="all" aria-label="상태 필터">
            <option value="all">상태 필터</option>
            <option value="open">신청기간</option>
            <option value="closed">신청마감</option>
          </select>
          <button className="dropbtn">
            강좌명 <Icon name="chevronDown" size={12} />
          </button>
          <button className="arrange-icon" aria-label="목록형 보기">
            <Icon name="list" size={18} />
          </button>
        </div>

        <ul className="course-list">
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
