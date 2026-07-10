import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { V6Header } from "@/components/v6/Header";
import {
  courseInfo,
  courseList,
  curriculum,
  type Activity,
} from "@/data/mock";

export const v6Pages = [
  {
    href: "/v6/course/list",
    no: "02",
    title: "강의 목록",
    desc: "카테고리와 강의 카드를 중심으로 탐색하는 마켓형 목록",
    meta: "Catalog",
  },
  {
    href: "/v6/course/info",
    no: "05",
    title: "강의 상세",
    desc: "강의 소개, 커리큘럼, 신청 정보를 한 화면에서 비교",
    meta: "Detail",
  },
  {
    href: "/v6/course/view",
    no: "01",
    title: "내 학습",
    desc: "차시 목차와 진행률이 함께 보이는 학습 대시보드",
    meta: "Learn",
  },
  {
    href: "/v6/quiz/view",
    no: "03",
    title: "퀴즈 응시",
    desc: "마감, 문항 수, 점수를 확인하고 바로 응시",
    meta: "Quiz",
  },
  {
    href: "/v6/quiz/edit",
    no: "04",
    title: "퀴즈 빌더",
    desc: "문항 슬롯과 배점을 빠르게 조정하는 운영자 화면",
    meta: "Edit",
  },
  {
    href: "/v6/question/edit",
    no: "06",
    title: "질문 은행",
    desc: "문항 검색, 필터, 상태 관리를 위한 admin 테이블",
    meta: "Bank",
  },
];

export const finderFacets = [
  {
    label: "교육 목적",
    items: ["필수 이수", "신규 입문", "실무 심화", "시험 대비", "수료 관리"],
  },
  {
    label: "수강 대상",
    items: ["제조관리자", "품질 담당자", "RA/인허가", "MR/영업", "관리자/강사"],
  },
  {
    label: "교육 유형",
    items: ["온라인", "집합교육", "혼합교육", "마이크로러닝", "평가/모의고사"],
  },
  {
    label: "진행 상태",
    items: ["신청 가능", "수강 중", "수료 완료", "마감 임박", "재수강 가능"],
  },
];

export const quickFilters = [
  "전체",
  "신청 가능",
  "필수 이수",
  "수강 중",
  "마감 임박",
  "온라인",
  "평가 포함",
];

export function V6Footer() {
  return (
    <footer className="v6-footer">
      <div className="v6-container">
        <div>
          <strong>tubeLearn 4B · v6</strong>
          <p>basic 데이터 기반 인프런형 UIUX 리뉴얼 시안</p>
        </div>
        <p>한국제약바이오협회 교육 플랫폼 프로토타입</p>
      </div>
    </footer>
  );
}

export function V6Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="v6-shell">
      <V6Header />
      {children}
      <V6Footer />
    </div>
  );
}

export function PageHead({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc: string;
}) {
  return (
    <section className="v6-section-head">
      <p className="v6-eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{desc}</p>
    </section>
  );
}

export function CategoryChips({ active = "전체" }: { active?: string }) {
  return (
    <div className="v6-chip-row" aria-label="빠른 교육 필터">
      {quickFilters.map((item) => (
        <a href="#" key={item} className={`v6-chip ${item === active ? "active" : ""}`}>
          {item}
        </a>
      ))}
      <a href="#v6-finder" className="v6-chip more">
        상세 조건
        <Icon name="chevronDown" size={13} />
      </a>
    </div>
  );
}

export function CourseFinder() {
  return (
    <section className="v6-finder" id="v6-finder">
      <div className="v6-section-title">
        <div>
          <h2>교육 찾기</h2>
          <p>
            강의 분야가 계속 늘어나도 메뉴를 늘리지 않고 검색과 조건으로 좁힙니다.
          </p>
        </div>
        <label className="v6-finder-search">
          <Icon name="search" size={16} />
          <input placeholder="과정명, 직무, 교육 목적 검색" />
        </label>
      </div>
      <div className="v6-finder-grid">
        {finderFacets.map((facet) => (
          <article key={facet.label} className="v6-finder-group">
            <h3>{facet.label}</h3>
            <ul>
              {facet.items.map((item, index) => (
                <li key={item}>
                  <a href="#">
                    <span>{item}</span>
                    <em>{12 - index * 2}개</em>
                  </a>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PageCards() {
  return (
    <section className="v6-section">
      <div className="v6-section-title">
        <div>
          <h2>동일 데이터로 보는 6개 화면</h2>
          <p>원본 LMS 정보는 유지하고 화면 문법만 강의 플랫폼형으로 바꿉니다.</p>
        </div>
      </div>
      <div className="v6-page-grid">
        {v6Pages.map((page) => (
          <Link href={page.href} key={page.href} className="v6-page-card">
            <span className="v6-page-no">{page.no}</span>
            <span className="v6-page-meta">{page.meta}</span>
            <strong>{page.title}</strong>
            <p>{page.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CourseHero() {
  return (
    <section className="v6-course-hero">
      <div className="v6-course-hero-media">
        <span className="v6-badge green">GMP · 입문 추천</span>
        <h1>{courseInfo.title}</h1>
        <div className="v6-hero-meta">
          <span>
            <Icon name="user" size={14} />
            {courseInfo.professor}
          </span>
          <span>
            <Icon name="video" size={14} />
            {curriculum.length}개 섹션
          </span>
          <span>
            <Icon name="calendar" size={14} />
            상시 수강
          </span>
        </div>
      </div>
    </section>
  );
}

export function EnrollCard() {
  return (
    <aside className="v6-enroll-card">
      <span className="v6-badge green">신청 가능</span>
      <p className="v6-price">{courseInfo.price}</p>
      <Link href="/v6/course/view" className="v6-btn primary">
        수강 신청하기
      </Link>
      <Link href="/v6/quiz/view" className="v6-btn" style={{ width: "100%", marginTop: 8 }}>
        퀴즈 미리보기
      </Link>
      <ul className="v6-fact-list">
        <li>
          신청기간 <strong>{courseInfo.applyPeriod}</strong>
        </li>
        <li>
          수강기간 <strong>{courseInfo.studyPeriod}</strong>
        </li>
        <li>
          총 학습시간 <strong>{courseInfo.totalTime}</strong>
        </li>
        <li>
          교재 <strong>별도 제공 없음</strong>
        </li>
      </ul>
    </aside>
  );
}

export function ActivityRow({ activity }: { activity: Activity }) {
  const tone = activity.status === "todo" ? "" : activity.status === "done" ? "green" : "yellow";
  const label =
    activity.status === "todo" ? "미완료" : activity.status === "done" ? "완료" : "완료 체크";

  return (
    <div className="v6-activity-row">
      <span className="v6-activity-icon">
        <Icon name={activity.icon === "quiz" ? "quiz" : activity.icon === "doc" ? "doc" : "video"} />
      </span>
      <div>
        <strong>{activity.name}</strong>
        <small>{activity.icon === "quiz" ? "퀴즈 활동" : "학습 콘텐츠"}</small>
      </div>
      <span className={`v6-badge ${tone}`}>{label}</span>
    </div>
  );
}

export function CurriculumList({ limit }: { limit?: number }) {
  const list = limit ? curriculum.slice(0, limit) : curriculum;

  return (
    <div className="v6-curriculum">
      {list.map((session) => (
        <article key={session.title} className="v6-curriculum-item">
          <strong>{session.title}</strong>
          <ul>
            {session.items.slice(0, 8).map((item, index) => (
              <li key={`${session.title}-${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export const featuredCourses = courseList.slice(0, 4);
