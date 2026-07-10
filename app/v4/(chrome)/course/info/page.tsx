import Link from "next/link";
import V4CatalogShell from "@/components/v4/catalog/V4CatalogShell";
import Icon from "@/components/ui/Icon";
import { courseInfo, curriculum } from "@/data/v4";
import "@/styles/v4/catalog.css";

export const metadata = { title: "강의 상세 | tubeLearn 4B v4 시안" };

const infoRows: [string, string][] = [
  ["교수자", courseInfo.professor],
  ["신청기간", courseInfo.applyPeriod],
  ["수강기간", courseInfo.studyPeriod],
  ["총 학습시간", courseInfo.totalTime],
  ["비회원사 과정", courseInfo.priceNonMember],
  ["회원사 과정", courseInfo.priceMember],
];

/* v4 강의 상세 — 카탈로그(목록)와 몰입 학습 셸을 잇는 다리.
   "수강신청" CTA가 /v4/course/view(차시 로비)로 연결되어, v4가
   처음부터 끝까지 하나의 여정으로 이어지도록 한다
   (목록 → 상세/신청 → 로비 → 몰입 학습). */

export default function CourseInfoPageV4() {
  return (
    <div className="page-course-info v4-course-info">
      <V4CatalogShell title="강좌신청" activeCategory="수료과정" showChildren>
        <article className="v4-apply-hero">
          <div className="v4-apply-thumb">
            <span className="thumb thumb-0" />
          </div>

          <div className="v4-apply-info">
            <h2 className="v4-apply-title">{courseInfo.title}</h2>
            <button className="v4-apply-favorite">
              <Icon name="star" size={16} />
              관심강좌 등록
            </button>

            <ul className="v4-apply-list">
              {infoRows.map(([label, value]) => (
                <li key={label}>
                  <span>{label}</span>
                  <em>{value}</em>
                </li>
              ))}
            </ul>

            <p className="v4-apply-price">{courseInfo.price}</p>

            <div className="v4-apply-actions">
              <button className="v4-apply-secondary">수강신청 공문</button>
              <button className="v4-apply-secondary">강의 소개서</button>
            </div>
            <Link href="/v4/course/view" className="v4-apply-cta">
              수강신청
              <Icon name="chevronRight" size={16} />
            </Link>
          </div>
        </article>

        <div className="v4-apply-sections">
          <section>
            <h3>강좌소개</h3>
            <p>{courseInfo.intro}</p>
          </section>

          <section>
            <h3>강의 목록</h3>
            <ol className="v4-curriculum-list">
              {curriculum.map((session) => (
                <li key={session.title}>
                  <p className="v4-curriculum-title">{session.title}</p>
                  <p className="v4-curriculum-meta">
                    활동 {session.items.length}개
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h3>교재 정보</h3>
            <p>{courseInfo.bookInfo}</p>
          </section>
        </div>
      </V4CatalogShell>
    </div>
  );
}
