import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { V5TopNav, v5Href } from "@/components/v5/shared";
import { v5Pages } from "@/data/v5";

export default function V5Home() {
  return (
    <main className="v5-home">
      <V5TopNav />
      <section className="v5-hero">
        <p className="v5-eyebrow">kpbma(tubelearn) LMS 리뉴얼 · Version 5</p>
        <h1>같은 6개 페이지, 두 개의 완전히 다른 UIUX 문법</h1>
        <p>
          v5는 새 기능을 더하는 버전이 아니라 basic 프레임을 벗어나는 비교
          실험입니다. 업무 보드형은 상태와 다음 행동을 전면화하고, 콘솔형은
          운영자가 빠르게 검수·편집할 수 있는 고밀도 화면으로 재구성합니다.
        </p>
      </section>

      <section className="v5-variant-grid" aria-label="v5 시안 선택">
        <article>
          <span className="v5-variant-icon">
            <Icon name="grid" size={26} />
          </span>
          <h2>업무 보드형</h2>
          <p>
            강좌, 차시, 문항을 상태별 작업 카드로 재배치합니다. 기존
            사이드바/본문 구조 대신 “지금 무엇을 처리해야 하는가”를 화면
            중심에 둡니다.
          </p>
          <Link href={v5Href("board", "course-list")}>보드형 보기</Link>
        </article>
        <article>
          <span className="v5-variant-icon console">
            <Icon name="list" size={26} />
          </span>
          <h2>콘솔형 고밀도 UI</h2>
          <p>
            교수자·운영자 관점에서 테이블, 속성 패널, 필터, 빠른 액션을
            전면화합니다. 같은 데이터를 더 조밀하고 반복 작업에 맞게 다룹니다.
          </p>
          <Link href={v5Href("console", "course-list")}>콘솔형 보기</Link>
        </article>
      </section>

      <section className="v5-compare-list">
        <h2>동일 페이지 비교 진입</h2>
        <ul>
          {v5Pages.map((page) => (
            <li key={page.key} id={page.key}>
              <span>{page.no}</span>
              <strong>{page.title}</strong>
              <p>{page.original}</p>
              <div>
                <Link href={v5Href("board", page.key)}>보드형</Link>
                <Link href={v5Href("console", page.key)}>콘솔형</Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
