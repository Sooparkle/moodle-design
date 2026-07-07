import DetailShell from "@/components/shell/DetailShell";
import InfoBoard from "@/components/lecture/InfoBoard";
import TabNav from "@/components/lecture/TabNav";
import Icon from "@/components/ui/Icon";
import { quizTabs, quizInfo } from "@/data/mock";
import "@/styles/pages/quiz.css";

export const metadata = { title: "퀴즈 | tubeLearn 4B 리뉴얼 시안" };

export default function QuizViewPage() {
  return (
    <div className="page-quiz-view">
      <DetailShell>
        <div className="lecture-set">
          <span className="set-location">
            {quizInfo.session} <Icon name="chevronRight" size={12} /> {quizInfo.name}
          </span>
        </div>

        <TabNav tabs={quizTabs} active="퀴즈" />

        <InfoBoard>
          <div className="quiz-mark-row">
            <button className="btn-mark-done">완료로 표시</button>
          </div>

          {/* 퀴즈 마감 경고 배너 — warning subtle 배경 + strong 텍스트 + primary 아이콘
              (design_guideline.md §3 component 토큰 예시) */}
          <div className="notice-banner">
            <span className="banner-icon">
              <Icon name="warning" size={18} />
            </span>
            <span>
              이 퀴즈는 <strong>2026.07.31 23:59</strong>에 마감됩니다. 마감
              이후에는 응시할 수 없습니다.
            </span>
          </div>

          <div className="quiz-actions">
            <button className="btn btn-primary">퀴즈 미리보기</button>
            <button className="btn btn-blue">질문 추가</button>
          </div>

          <p className="quiz-grading">{quizInfo.grading}</p>
        </InfoBoard>
      </DetailShell>
    </div>
  );
}
