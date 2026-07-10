import Link from "next/link";
import Icon from "@/components/ui/Icon";
import {
  consoleAlerts,
  consoleMetrics,
  courseInfo,
  courseList,
  currentSession,
  questionBank,
  quizInfo,
  quizQuestions,
  sessionContent,
  type V5PageKey,
} from "@/data/v5";
import { PageIntro, StatusPill, V5TopNav, v5Href } from "@/components/v5/shared";

export default function ConsolePage({ pageKey }: { pageKey: V5PageKey }) {
  return (
    <main className="v5-console-page">
      <V5TopNav variant="console" active={pageKey} />
      <PageIntro variant="console" pageKey={pageKey} />
      <ConsoleMetrics />
      <div className="v5-console-layout">
        <aside className="v5-console-rail">
          <h2>운영 알림</h2>
          {consoleAlerts.map((alert) => (
            <p key={alert}>
              <Icon name="warning" size={15} />
              {alert}
            </p>
          ))}
        </aside>
        <section className="v5-console-main">
          {pageKey === "course-list" && <CourseListConsole />}
          {pageKey === "course-info" && <CourseInfoConsole />}
          {pageKey === "course-view" && <CourseViewConsole />}
          {pageKey === "quiz-view" && <QuizViewConsole />}
          {pageKey === "quiz-edit" && <QuizEditConsole />}
          {pageKey === "question-edit" && <QuestionBankConsole />}
        </section>
      </div>
    </main>
  );
}

function ConsoleMetrics() {
  return (
    <section className="v5-console-metrics">
      {consoleMetrics.map((metric) => (
        <div key={metric.label}>
          <span>{metric.label}</span>
          <strong>{metric.value}</strong>
        </div>
      ))}
    </section>
  );
}

function ConsolePanel({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <article className="v5-console-panel">
      <div className="v5-console-panel-head">
        <h2>{title}</h2>
        {action}
      </div>
      {children}
    </article>
  );
}

function CourseListConsole() {
  return (
    <ConsolePanel title="강좌 운영 테이블" action={<button type="button">필터 저장</button>}>
      <table className="v5-data-table">
        <thead>
          <tr>
            <th>상태</th>
            <th>강좌명</th>
            <th>분류</th>
            <th>신청기간</th>
            <th>차시</th>
            <th>동작</th>
          </tr>
        </thead>
        <tbody>
          {courseList.map((item) => (
            <tr key={item.id}>
              <td>
                <StatusPill tone={item.applying ? "success" : "neutral"}>
                  {item.applying ? "신청중" : "마감"}
                </StatusPill>
              </td>
              <td>{item.title}</td>
              <td>{item.category}</td>
              <td>{item.applyPeriod.join(" - ")}</td>
              <td>{item.sessions}</td>
              <td>
                <Link href={v5Href("console", "course-info")}>검수</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ConsolePanel>
  );
}

function CourseInfoConsole() {
  return (
    <div className="v5-console-split">
      <ConsolePanel title="강의 메타">
        <dl className="v5-console-defs">
          <div>
            <dt>강의명</dt>
            <dd>{courseInfo.title}</dd>
          </div>
          <div>
            <dt>교수자</dt>
            <dd>{courseInfo.professor}</dd>
          </div>
          <div>
            <dt>신청기간</dt>
            <dd>{courseInfo.applyPeriod}</dd>
          </div>
          <div>
            <dt>학습기간</dt>
            <dd>{courseInfo.studyPeriod}</dd>
          </div>
        </dl>
      </ConsolePanel>
      <ConsolePanel title="검수 액션">
        <div className="v5-action-stack">
          <button type="button">신청 화면 미리보기</button>
          <button type="button">커리큘럼 검수</button>
          <Link href={v5Href("console", "course-view")}>수강 화면 점검</Link>
        </div>
      </ConsolePanel>
    </div>
  );
}

function CourseViewConsole() {
  return (
    <div className="v5-console-split wide">
      <ConsolePanel title={currentSession.title}>
        <table className="v5-data-table compact">
          <thead>
            <tr>
              <th>유형</th>
              <th>활동</th>
              <th>상태</th>
              <th>점검</th>
            </tr>
          </thead>
          <tbody>
            {[...currentSession.activities, currentSession.outro].map((activity) => (
              <tr key={activity.name}>
                <td>{activity.icon}</td>
                <td>{activity.name}</td>
                <td>{activity.status}</td>
                <td>
                  <button type="button">열기</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ConsolePanel>
      <ConsolePanel title="교안 원문">
        <div className="v5-console-doc">
          {sessionContent.sections.map((section) => (
            <section key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.blocks[0]?.items[0]}</p>
            </section>
          ))}
        </div>
      </ConsolePanel>
    </div>
  );
}

function QuizViewConsole() {
  return (
    <ConsolePanel title="퀴즈 설정 검수">
      <table className="v5-data-table">
        <tbody>
          <tr>
            <th>퀴즈명</th>
            <td>{quizInfo.name}</td>
          </tr>
          <tr>
            <th>차시</th>
            <td>{quizInfo.session}</td>
          </tr>
          <tr>
            <th>채점</th>
            <td>{quizInfo.grading}</td>
          </tr>
          <tr>
            <th>문항/총점</th>
            <td>
              {quizInfo.questionCount}문항 · {quizInfo.totalPoints}
            </td>
          </tr>
        </tbody>
      </table>
    </ConsolePanel>
  );
}

function QuizEditConsole() {
  return (
    <div className="v5-console-split wide">
      <ConsolePanel title="문항 슬롯">
        <table className="v5-data-table compact">
          <thead>
            <tr>
              <th>No</th>
              <th>페이지</th>
              <th>문항</th>
              <th>배점</th>
              <th>버전</th>
            </tr>
          </thead>
          <tbody>
            {quizQuestions.map((question) => (
              <tr key={question.no}>
                <td>{question.no}</td>
                <td>{question.page}</td>
                <td>{question.text}</td>
                <td>{question.points}</td>
                <td>{question.version}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ConsolePanel>
      <ConsolePanel title="속성 패널">
        <div className="v5-property-panel">
          <label>
            최대 성적
            <input defaultValue={quizInfo.maxGrade} />
          </label>
          <label>
            총점
            <input defaultValue={quizInfo.totalPoints} />
          </label>
          <button type="button">저장</button>
        </div>
      </ConsolePanel>
    </div>
  );
}

function QuestionBankConsole() {
  return (
    <ConsolePanel title="질문 은행 데이터 그리드" action={<button type="button">새 질문</button>}>
      <table className="v5-data-table">
        <thead>
          <tr>
            <th>
              <input type="checkbox" aria-label="전체 선택" />
            </th>
            <th>유형</th>
            <th>질문</th>
            <th>상태</th>
            <th>버전</th>
            <th>작성자</th>
            <th>동작</th>
          </tr>
        </thead>
        <tbody>
          {questionBank.questions.map((question) => (
            <tr key={question.name}>
              <td>
                <input type="checkbox" aria-label={`${question.name} 선택`} />
              </td>
              <td>{question.type}</td>
              <td>{question.name}</td>
              <td>
                <StatusPill tone="success">{question.status}</StatusPill>
              </td>
              <td>{question.version}</td>
              <td>
                {question.createdBy}
                <small>{question.createdAt}</small>
              </td>
              <td>
                <button type="button">편집</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ConsolePanel>
  );
}
