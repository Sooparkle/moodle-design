import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { PageCards, featuredCourses } from "@/components/v6/inflearn";
import { CategoryExplore } from "@/components/v6/CategoryExplore";
import { CourseCard } from "@/components/v6/CourseCard";

export default function V6Home() {
  return (
    <main className="v6-main">
      <div className="v6-container">
        <section className="v6-hero">
          <div>
            <p className="v6-eyebrow">Version 6 · Inflearn-style UIUX Renewal</p>
            <h1>강의를 발견하고 바로 학습하는 마켓형 LMS</h1>
            <p>
              basic의 데이터 정보만 유지하고 화면 구조는 강의 플랫폼에 맞게
              다시 그렸습니다. 탐색, 상세 비교, 내 학습, 운영자 편집 흐름을
              각각 다른 목적의 화면으로 분리합니다.
            </p>
            <div className="v6-actions">
              <Link href="/v6/course/list" className="v6-btn primary">
                강의 둘러보기
                <Icon name="chevronRight" size={16} />
              </Link>
              <Link href="/v6/course/view" className="v6-btn">
                내 학습 이어가기
              </Link>
            </div>
          </div>
          <div className="v6-hero-stack" aria-label="추천 강의">
            {featuredCourses.map((item) => (
              <CourseCard key={item.id} item={item} compact />
            ))}
          </div>
        </section>

        <CategoryExplore />

        <section className="v6-section">
          <div className="v6-section-title">
            <div>
              <h2>지금 열려 있는 강의</h2>
              <p>수강 가능한 과정을 먼저 보여주는 인프런형 홈 구성입니다.</p>
            </div>
            <Link href="/v6/course/list" className="v6-btn">
              전체 보기
            </Link>
          </div>
          <div className="v6-course-grid">
            {featuredCourses.map((item) => (
              <CourseCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <PageCards />
      </div>
    </main>
  );
}
