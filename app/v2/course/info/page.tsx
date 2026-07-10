import CatalogShell from "@/components/v2/shell/CatalogShell";
import Icon from "@/components/ui/Icon";
import { courseInfo, curriculum } from "@/data/mock";
import "@/styles/pages/course-info.css";

export const metadata = { title: "강의 상세 | tubeLearn 4B v2 시안" };

const infoRows: [string, string][] = [
  ["교수자", courseInfo.professor],
  ["신청기간", courseInfo.applyPeriod],
  ["수강기간", courseInfo.studyPeriod],
  ["총 학습시간", courseInfo.totalTime],
  ["비회원사 과정", courseInfo.priceNonMember],
  ["회원사 과정", courseInfo.priceMember],
];

/* One Primary per Surface(§3.4) — "수강신청"만 btn-cta(Primary)로 남기고
   나머지 두 버튼은 btn-secondary로 격하했다. */
export default function CourseInfoPageV2() {
  return (
    <div className="page-course-info">
      <CatalogShell title="강좌신청" activeCategory="수료과정" showChildren>
        <article className="apply-detail">
          <div className="detail-top">
            <div className="detail-thumbnail">
              <span className="thumb thumb-0" />
            </div>

            <div className="detail-info">
              <h2 className="info-title">{courseInfo.title}</h2>
              <button className="btn-favorite">
                <Icon name="star" size={16} />
                관심강좌 등록
              </button>

              <ul className="info-list">
                {infoRows.map(([label, value]) => (
                  <li key={label} className="info-item">
                    <span className="item-label">{label}</span>
                    <span className="item-value">{value}</span>
                  </li>
                ))}
              </ul>

              <p className="info-price">{courseInfo.price}</p>

              <div className="info-btn-box">
                <button className="btn btn-secondary">수강신청 공문</button>
                <button className="btn btn-secondary">강의 소개서</button>
              </div>
              <button className="btn btn-cta btn-apply">수강신청</button>
            </div>
          </div>

          <div className="detail-bottom">
            <ul className="detail-tab">
              <li className="active">
                <button>강좌소개</button>
              </li>
              <li>
                <button>강의 목록</button>
              </li>
              <li>
                <button>교재 정보</button>
              </li>
            </ul>

            <div className="detail-panel">
              <section className="detail-cont">
                <h3>강좌소개</h3>
                <p>{courseInfo.intro}</p>
              </section>

              <section className="detail-cont">
                <h3>강의 목록</h3>
                <div className="detail-items">
                  {curriculum.map((session) => (
                    <div key={session.title} className="detail-item">
                      <strong>{session.title}</strong>
                      <ul>
                        {session.items.map((item, i) => (
                          <li key={`${item}-${i}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="detail-cont">
                <h3>교재 정보</h3>
                <p>{courseInfo.bookInfo}</p>
              </section>
            </div>
          </div>
        </article>
      </CatalogShell>
    </div>
  );
}
