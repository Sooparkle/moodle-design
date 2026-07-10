import Icon from "@/components/ui/Icon";
import { quizInfo, quizQuestions } from "@/data/mock";
import { PageHead } from "@/components/v6/inflearn";

export const metadata = {
  title: "퀴즈 편집 | v6 Inflearn-style Renewal",
};

export default function V6QuizEditPage() {
  return (
    <main className="v6-main">
      <div className="v6-container">
        <PageHead
          eyebrow="Quiz Builder"
          title="문항 슬롯과 배점을 빠르게 조정"
          desc="운영자가 문항 순서, 버전, 점수를 한 화면에서 검수하는 퀴즈 빌더입니다."
        />
        <section className="v6-admin-layout">
          <div>
            <div className="v6-admin-toolbar">
              <div>
                <h2>{quizInfo.name} 문항 구성</h2>
                <p className="v6-card-meta">
                  문항 {quizInfo.questionCount}개 · 총점 {quizInfo.totalPoints}
                </p>
              </div>
              <div className="v6-filter-controls">
                <button className="v6-btn">페이지 재설정</button>
                <button className="v6-btn primary">문항 추가</button>
              </div>
            </div>
            <div className="v6-slot-list">
              {quizQuestions.map((question) => (
                <article key={question.no} className="v6-slot">
                  <span className="v6-slot-no">{question.no}</span>
                  <div>
                    <strong>{question.text}</strong>
                    <small>
                      페이지 {question.page} · {question.version}
                    </small>
                  </div>
                  <span className="v6-badge green">
                    {question.points}
                    <Icon name="pencil" size={12} />
                  </span>
                </article>
              ))}
            </div>
          </div>
          <aside className="v6-side-card">
            <h3>검수 패널</h3>
            <ul className="v6-stat-list" style={{ paddingTop: 16 }}>
              <li>
                상태 <strong>{quizInfo.open}</strong>
              </li>
              <li>
                최고 점수 <strong>{quizInfo.maxGrade}</strong>
              </li>
              <li>
                총 배점 <strong>{quizInfo.totalPoints}</strong>
              </li>
              <li>
                섞기 <strong>비활성</strong>
              </li>
            </ul>
            <div className="v6-actions" style={{ padding: "0 16px 16px", marginTop: 0 }}>
              <button className="v6-btn primary">저장</button>
              <button className="v6-btn">미리보기</button>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
