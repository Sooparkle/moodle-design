import Link from "next/link";
import "@/styles/pages/home.css";

const pages = [
  {
    href: "/basic/course/list",
    no: "02",
    title: "강의 목록",
    desc: "카탈로그 셸 B · 카드 그리드 + 카테고리 내비 + 필터/페이징",
    original: "/local/course/list.php",
  },
  {
    href: "/basic/course/info",
    no: "05",
    title: "강의 상세",
    desc: "카탈로그 셸 B · 썸네일 + 신청 패널 + 탭 + 커리큘럼",
    original: "/local/course/info.php?id=61",
  },
  {
    href: "/basic/course/view",
    no: "01",
    title: "강의(수강)",
    desc: "상세 셸 A · 차시 필터 + 활동 목록 + 학습 콘텐츠",
    original: "/course/view.php?id=61",
  },
  {
    href: "/basic/quiz/view",
    no: "03",
    title: "퀴즈 보기",
    desc: "상세 셸 A · 퀴즈 탭 내비 + 응시 정보 카드",
    original: "/mod/quiz/view.php?id=612",
  },
  {
    href: "/basic/quiz/edit",
    no: "04",
    title: "퀴즈 편집(질문설정)",
    desc: "상세 셸 A · 문항 목록 + 배점 + 편집 툴바",
    original: "/mod/quiz/edit.php?cmid=612",
  },
  {
    href: "/basic/question/edit",
    no: "06",
    title: "질문 은행",
    desc: "상세 셸 A · 범주 선택 + 표시 옵션 + 질문 테이블",
    original: "/question/edit.php?cmid=616",
  },
];

export default function Home() {
  return (
    <main className="page-home wrap">
      <p className="home-eyebrow">kpbma(tubelearn) LMS 리뉴얼 · Basic Version</p>
      <h1>디자인 가이드라인 적용 프로토타입</h1>
      <p className="home-desc">
        site-analysis의 6개 페이지 구조를 유지하면서 design_guideline.md의 토큰
        체계(Okabe-Ito 상태색 3단 · 8px 배수 spacing · 1.25 타이포 스케일)를
        적용한 재스킨 시안입니다.
      </p>

      <ul className="home-grid">
        {pages.map((p) => (
          <li key={p.href}>
            <Link href={p.href}>
              <span className="home-no">{p.no}</span>
              <strong>{p.title}</strong>
              <span className="home-card-desc">{p.desc}</span>
              <code>{p.original}</code>
            </Link>
          </li>
        ))}
      </ul>

      <section className="home-tokens">
        <h2>상태색 토큰 미리보기</h2>
        <p>
          Subtle(배경) + Strong(텍스트) + Primary(아이콘/테두리) 3단 조합 —
          Warning은 원색 텍스트 금지, 항상 틴트 배경과 어두운 텍스트로만
          사용합니다.
        </p>
        <div className="token-row">
          <span className="badge badge-info">Info · 안내</span>
          <span className="badge badge-success">Success · 완료</span>
          <span className="badge badge-warning">Warning · 경고</span>
          <span className="badge badge-danger">Danger · 지연</span>
          <span className="badge badge-neutral">Neutral · 미완료</span>
        </div>
      </section>
    </main>
  );
}
