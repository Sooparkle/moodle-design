import Link from "next/link";
import "@/styles/pages/home.css";

/* v4 서브 허브 — v4는 6개 화면 프레임을 처음으로 깬다(문서 §4):
   course/view가 로비/몰입 셸로 갈라지고, quiz/edit·question/edit이
   워크스페이스 하나로 합쳐지며, AI는 화면이 아닌 레이어로 얹힌다.
   course/list·course/info는 문서 범위(§1·§2) 밖이라 새로운 IA를
   시도하지 않지만, 로비와 같은 톤(brand-navy 강조)으로 다시 그려
   목록→상세/신청→로비→몰입 학습이 하나의 여정으로 이어지게 했다. */

const pages = [
  {
    href: "/v4/course/list",
    no: "02",
    title: "강의 목록",
    desc: "카탈로그 카드 그리드 — 카드 전체가 강의 상세로 연결된다",
    original: "/local/course/list.php",
  },
  {
    href: "/v4/course/info",
    no: "05",
    title: "강의 상세 · 신청",
    desc: "수강신청 CTA가 곧바로 차시 로비로 연결되어 목록→신청→학습이 끊기지 않는다",
    original: "/local/course/info.php?id=61",
  },
  {
    href: "/v4/course/view",
    no: "01",
    title: "차시 로비",
    desc: "기존 강의(수강) 화면의 후신 — 이어보기 배너와 활동 목록, 임의 활동 진입",
    original: "/course/view.php?id=61",
  },
  {
    href: "/v4/learn",
    no: "01+03",
    title: "몰입 학습 셸",
    desc: "헤더·사이드바·푸터 없는 전용 셸. 플레이리스트 자동 진행 + 인라인 확인 퀴즈 + 교안 근거 Q&A 패널(AI)",
    original: "course/view + quiz/view 통합",
  },
  {
    href: "/v4/workspace",
    no: "04+06",
    title: "문항 워크스페이스",
    desc: "퀴즈 편집 + 질문 은행을 분할 뷰 하나로 병합. 키보드(j/k·⌘K)·일괄 작업·AI 문항 초안(승인 게이트)",
    original: "quiz/edit + question/edit 통합",
  },
];

export default function V4Home() {
  return (
    <main className="page-home wrap">
      <p className="home-eyebrow">kpbma(tubelearn) LMS 리뉴얼 · Version 4</p>
      <h1>화면 안의 경험 재발명</h1>
      <p className="home-desc">
        basic·v2가 6개 화면의 다른 버전이었다면, v4는 화면 구성 자체를
        바꿉니다 — 강의(수강)는 로비와 몰입 셸로 나뉘고, 퀴즈 편집과 질문
        은행은 워크스페이스 하나로 합쳐지며, AI는 별도 화면이 아니라 헤더
        검색·학습 중 Q&A·문항 초안 생성이라는 레이어로 얹힙니다(전부 목업).
        적용 근거는 <code>docs/v4_exploration.md</code>에 정리되어 있습니다.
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
