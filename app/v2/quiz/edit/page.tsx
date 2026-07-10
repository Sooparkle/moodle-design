import DetailShell from "@/components/v2/shell/DetailShell";
import InfoBoard from "@/components/lecture/InfoBoard";
import TabNav from "@/components/lecture/TabNav";
import Icon from "@/components/ui/Icon";
import { quizTabs, quizInfo, quizQuestions } from "@/data/mock";
import "@/styles/pages/quiz.css";

export const metadata = { title: "퀴즈 편집 | tubeLearn 4B v2 시안" };

/* - 툴바의 두 액션은 Secondary로, 이 화면의 유일한 Primary는 "저장"(§3.4).
   - 삭제 아이콘 단독 노출 금지(§3.5, Tanış et al. 2022) — 텍스트 라벨 보강. */
export default function QuizEditPageV2() {
  return (
    <div className="page-quiz-edit">
      <DetailShell>
        <div className="lecture-set">
          <span className="set-location">
            {quizInfo.session} <Icon name="chevronRight" size={12} /> {quizInfo.name}
          </span>
        </div>

        <TabNav tabs={quizTabs} active="질문들" />

        <InfoBoard>
          <div className="quiz-edit-content">
            <h2>질문들</h2>
            <div className="edit-top-controls">
              <p className="quiz-status">
                질문: {quizInfo.questionCount} |{" "}
                <span className="badge badge-success">
                  <Icon name="check" size={12} strokeWidth={2.4} />
                  {quizInfo.open}
                </span>
              </p>
              <div className="max-grade">
                <label htmlFor="maxgrade">최대 성적</label>
                <input id="maxgrade" type="text" defaultValue={quizInfo.maxGrade} />
                <button className="btn btn-primary">저장</button>
              </div>
            </div>

            <div className="edit-toolbar">
              <div className="toolbar-btns">
                <button className="btn btn-secondary">페이지 재설정</button>
                <button className="btn btn-secondary">여러 항목 선택</button>
              </div>
              <p className="total-points">총점: {quizInfo.totalPoints}</p>
            </div>

            <div className="shuffle-row">
              <label>
                <input type="checkbox" /> 질문 섞기
              </label>
              <span className="help-dot" title="도움말">
                ?
              </span>
            </div>

            <ul className="slots">
              {quizQuestions.map((q) => (
                <li key={q.no} className="slot-page">
                  <div className="page-row">
                    <span className="page-name">페이지 {q.page}</span>
                    <button className="add-menu">
                      추가하다 <Icon name="chevronDown" size={12} />
                    </button>
                  </div>
                  <div className="slot-row">
                    <span className="slot-drag" aria-label="순서 이동">
                      <Icon name="drag" size={16} />
                    </span>
                    <span className="slot-no">{q.no}</span>
                    <span className="slot-type">
                      <Icon name="list" size={16} />
                    </span>
                    <span className="slot-gear">
                      <Icon name="gear" size={16} />
                    </span>
                    <a href="#" className="slot-text">
                      {q.text}
                    </a>
                    <select defaultValue={q.version} aria-label="질문 버전">
                      <option>{q.version}</option>
                    </select>
                    <span className="slot-icons">
                      <button aria-label="미리보기">
                        <Icon name="zoomIn" size={16} />
                      </button>
                      <button className="v2-btn-danger-label">
                        <Icon name="trash" size={14} />
                        삭제
                      </button>
                    </span>
                    <span className="slot-points">
                      {q.points}
                      <button aria-label="배점 수정">
                        <Icon name="pencil" size={13} />
                      </button>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </InfoBoard>
      </DetailShell>
    </div>
  );
}
