import Icon from "@/components/ui/Icon";
import LectureSidebar from "@/components/lecture/LectureSidebar";
import { course } from "@/data/mock";

/* 셸 A — 상세 셸 (강의/퀴즈/질문).
   .lecture_detail_wrap > .lecture_head + .lecture_body(.n1 + .n2) 골격 재현. */

export default function DetailShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="lecture-detail-wrap">
      <div className="lecture-head">
        <div className="wrap">
          <div className="lecture-title">
            <Icon name="docs" size={24} className="title-icon" />
            <span className="course-name">{course.title}</span>
            <span className="sep">|</span>
            <span className="prof-name">{course.professor}</span>
          </div>
          <select className="lecture-select" defaultValue="current" aria-label="강좌 선택">
            <option value="current">수강중인 강좌</option>
            <option value="done">수강완료 강좌</option>
          </select>
        </div>
      </div>

      <div className="lecture-body">
        <div className="wrap">
          <div className="lecture-box-n1">{children}</div>
          <div className="lecture-box-n2">
            <LectureSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
