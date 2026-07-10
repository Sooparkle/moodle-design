import Link from "next/link";
import "@/styles/pages/home.css";

const pages = [
  {
    href: "/v2/course/list",
    no: "02",
    title: "강의 목록",
    desc: "카드 전체 클릭 + 표시 속성별 필터 바(분류/신청상태)",
    original: "/local/course/list.php",
  },
  {
    href: "/v2/course/info",
    no: "05",
    title: "강의 상세",
    desc: "CTA 위계 단일화(수강신청만 Primary) + 요약 정보 리스트",
    original: "/local/course/info.php?id=61",
  },
  {
    href: "/v2/course/view",
    no: "01",
    title: "강의(수강)",
    desc: "이어서 학습하기 배너 + task-list 활동 행(행 전체 클릭)",
    original: "/course/view.php?id=61",
  },
  {
    href: "/v2/quiz/view",
    no: "03",
    title: "퀴즈 보기",
    desc: "관리 화면 버튼 위계 정리(Layer A 우선)",
    original: "/mod/quiz/view.php?id=612",
  },
  {
    href: "/v2/quiz/edit",
    no: "04",
    title: "퀴즈 편집(질문설정)",
    desc: "삭제 아이콘에 텍스트 라벨 보강 + 툴바 위계 분리",
    original: "/mod/quiz/edit.php?cmid=612",
  },
  {
    href: "/v2/question/edit",
    no: "06",
    title: "질문 은행",
    desc: "테이블 열 위계(질문/상태 강조, 부가 정보 절제)",
    original: "/question/edit.php?cmid=616",
  },
];

export default function V2Home() {
  return (
    <main className="page-home wrap">
      <p className="home-eyebrow">kpbma(tubelearn) LMS 리뉴얼 · Version 2</p>
      <h1>IA 재설계 프로토타입</h1>
      <p className="home-desc">
        basic과 동일한 6개 화면·mock 데이터를 유지하면서, 화면 유형별로
        레이어 우선순위(탐색/학습/관리)를 다르게 적용해 정보구조와 레이아웃
        자체를 재설계한 시안입니다. 적용 근거는{" "}
        <code>docs/design_guideline_v2.md</code>에 정리되어 있습니다.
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
    </main>
  );
}
