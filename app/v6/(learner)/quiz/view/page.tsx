import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { quizInfo } from "@/data/mock";
import { PageHead } from "@/components/v6/inflearn";

export const metadata = {
  title: "퀴즈 보기 | v6 Inflearn-style Renewal",
};

export default function V6QuizViewPage() {
  return (
    <main className="v6-main">
      <div className="v6-container">
        <PageHead
          eyebrow="Quiz"
          title="퀴즈 응시 전 확인"
          desc="응시 조건, 마감, 배점 정보를 먼저 확인하고 바로 시작할 수 있는 퀴즈 랜딩입니다."
        />
        <section className="v6-quiz-landing">
          <div className="v6-quiz-card">
            <span className="v6-badge yellow">2026.07.31 23:59 마감</span>
            <h1>{quizInfo.session} · {quizInfo.name}</h1>
            <div className="v6-metric-grid">
              <div className="v6-metric">
                <span>문항 수</span>
                <strong>{quizInfo.questionCount}개</strong>
              </div>
              <div className="v6-metric">
                <span>최대 점수</span>
                <strong>{quizInfo.maxGrade}</strong>
              </div>
              <div className="v6-metric">
                <span>채점 방식</span>
                <strong>최고 점수</strong>
              </div>
            </div>
            <div className="v6-actions">
              <Link href="#" className="v6-btn primary">
                퀴즈 시작하기
                <Icon name="chevronRight" size={16} />
              </Link>
              <Link href="/v6/quiz/edit" className="v6-btn">
                문항 편집
              </Link>
            </div>
          </div>
          <aside className="v6-panel-card">
            <h2>응시 안내</h2>
            <p>{quizInfo.open}</p>
            <p>{quizInfo.grading}</p>
            <ul className="v6-fact-list">
              <li>
                관련 차시 <strong>{quizInfo.session}</strong>
              </li>
              <li>
                총점 <strong>{quizInfo.totalPoints}</strong>
              </li>
              <li>
                완료 조건 <strong>응시 제출</strong>
              </li>
            </ul>
          </aside>
        </section>
      </div>
    </main>
  );
}
