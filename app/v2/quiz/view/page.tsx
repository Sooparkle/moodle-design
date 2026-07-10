import DetailShell from "@/components/v2/shell/DetailShell";
import InfoBoard from "@/components/lecture/InfoBoard";
import TabNav from "@/components/lecture/TabNav";
import Icon from "@/components/ui/Icon";
import { quizTabs, quizInfo } from "@/data/mock";
import "@/styles/pages/quiz.css";

export const metadata = { title: "퀴즈 | tubeLearn 4B v2 시안" };

/* 관리 화면(Layer A 우선, §2)이므로 버튼 위계를 명확히 한다 —
   "질문 추가"가 이 화면의 유일한 Primary, "퀴즈 미리보기"는 Secondary. */
export default function QuizViewPageV2() {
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
            <button className="btn btn-primary">질문 추가</button>
            <button className="btn btn-secondary">퀴즈 미리보기</button>
          </div>

          <p className="quiz-grading">{quizInfo.grading}</p>
        </InfoBoard>
      </DetailShell>
    </div>
  );
}
