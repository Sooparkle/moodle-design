import Icon from "@/components/ui/Icon";
import { questionBank } from "@/data/mock";
import { PageHead } from "@/components/v6/inflearn";

export const metadata = {
  title: "질문 은행 | v6 Inflearn-style Renewal",
};

export default function V6QuestionEditPage() {
  return (
    <main className="v6-main">
      <div className="v6-container">
        <PageHead
          eyebrow="Question Bank"
          title="문항을 검색하고 상태를 관리하기"
          desc="질문은행은 강의 마켓 화면과 달리 반복 작업에 맞춘 고밀도 admin 테이블로 구성합니다."
        />
        <section className="v6-admin-toolbar">
          <div>
            <h2>질문 은행</h2>
            <p className="v6-card-meta">{questionBank.category}</p>
          </div>
          <div className="v6-filter-controls">
            <input className="v6-input" placeholder="문항명 검색" />
            <select className="v6-select" defaultValue="all" aria-label="문항 유형">
              <option value="all">전체 유형</option>
              <option value="ox">OX</option>
            </select>
            <button className="v6-btn primary">새 문항 만들기</button>
          </div>
        </section>
        <section className="v6-table-wrap">
          <table className="v6-table">
            <thead>
              <tr>
                <th>
                  <input type="checkbox" aria-label="전체 선택" />
                </th>
                <th>유형</th>
                <th>문항</th>
                <th>상태</th>
                <th>버전</th>
                <th>작성자</th>
                <th>작업</th>
              </tr>
            </thead>
            <tbody>
              {questionBank.questions.map((question) => (
                <tr key={question.name}>
                  <td>
                    <input type="checkbox" aria-label={`${question.name} 선택`} />
                  </td>
                  <td>
                    <span className="v6-badge yellow">{question.type}</span>
                  </td>
                  <td>
                    <a href="#">{question.name}</a>
                  </td>
                  <td>
                    <span className="v6-badge green">{question.status}</span>
                  </td>
                  <td>{question.version}</td>
                  <td>
                    {question.createdBy}
                    <br />
                    <span className="v6-card-meta">{question.createdAt}</span>
                  </td>
                  <td>
                    <button className="v6-btn">
                      편집
                      <Icon name="chevronDown" size={12} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section className="v6-panel-card v6-section">
          <h2>검색 옵션</h2>
          <p>{questionBank.sharedNote}</p>
          <p>{questionBank.tagNote}</p>
        </section>
      </div>
    </main>
  );
}
