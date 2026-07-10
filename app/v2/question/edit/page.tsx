import DetailShell from "@/components/v2/shell/DetailShell";
import InfoBoard from "@/components/lecture/InfoBoard";
import TabNav from "@/components/lecture/TabNav";
import Icon from "@/components/ui/Icon";
import { quizTabs, questionBank } from "@/data/mock";
import "@/styles/pages/quiz.css";

export const metadata = { title: "질문 은행 | tubeLearn 4B v2 시안" };

/* 테이블 열 위계(§4.6) — 가장 중요한 "질문"/"상태" 열은 강조하고,
   부가 정보("버전", "만든 사람")는 절제된 톤으로 낮춘다. */
export default function QuestionEditPageV2() {
  return (
    <div className="page-question-edit">
      <DetailShell>
        <TabNav tabs={quizTabs} active="질문 은행" />

        <InfoBoard>
          <div className="questionbank-window">
            <select className="qbank-nav" defaultValue="questions" aria-label="질문 은행 메뉴">
              <option value="questions">질문들</option>
              <option value="categories">범주</option>
              <option value="import">가져오기</option>
              <option value="export">내보내기</option>
            </select>

            <h2>질문 은행</h2>

            <div className="qbank-category">
              <label htmlFor="qbank-cat">범주 선택 :</label>
              <select id="qbank-cat" defaultValue={questionBank.category}>
                <option>{questionBank.category}</option>
              </select>
            </div>

            <p className="qbank-note">{questionBank.sharedNote}</p>
            <p className="qbank-note">{questionBank.tagNote}</p>

            <div className="qbank-filter">
              <select defaultValue="" aria-label="태그 필터">
                <option value="">태그로 필터링...</option>
              </select>
            </div>

            <div className="qbank-options">
              <label htmlFor="qbank-showtext">질문 목록에 질문 문장 보이기</label>
              <select id="qbank-showtext" defaultValue="no">
                <option value="no">아니요</option>
                <option value="yes">예</option>
              </select>
            </div>

            <fieldset className="qbank-search">
              <legend>검색 옵션 —</legend>
              <label>
                <input type="checkbox" defaultChecked /> 하위 범주의 질문도
                보여주기
              </label>
              <label>
                <input type="checkbox" /> 오래된 질문도 표시
              </label>
            </fieldset>

            <div className="createnewquestion">
              <button className="btn btn-primary">새 질문 만들기...</button>
            </div>

            <table className="qbank-table">
              <thead>
                <tr>
                  <th className="col-check">
                    <input type="checkbox" aria-label="전체 선택" />
                  </th>
                  <th className="col-type">유형</th>
                  <th>질문</th>
                  <th>동작</th>
                  <th>상태</th>
                  <th className="v2-col-muted">버전</th>
                  <th className="v2-col-muted">만든 사람</th>
                </tr>
              </thead>
              <tbody>
                {questionBank.questions.map((q) => (
                  <tr key={q.name}>
                    <td className="col-check">
                      <input type="checkbox" aria-label={`${q.name} 선택`} />
                    </td>
                    <td className="col-type">
                      <span className="qtype-chip">{q.type}</span>
                    </td>
                    <td>
                      <a href="#" className="qname v2-col-emphasis">
                        {q.name}
                      </a>
                    </td>
                    <td>
                      <button className="qedit-link">
                        편집 <Icon name="chevronDown" size={11} />
                      </button>
                    </td>
                    <td>
                      <span className="badge badge-success">{q.status}</span>
                    </td>
                    <td className="v2-col-muted">{q.version}</td>
                    <td className="col-created v2-col-muted">
                      {q.createdBy}
                      <small>{q.createdAt}</small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </InfoBoard>
      </DetailShell>
    </div>
  );
}
