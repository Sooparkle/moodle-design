import Link from "next/link";
import Icon from "@/components/ui/Icon";
import {
  boardColumns,
  course,
  courseInfo,
  currentSession,
  learningBoard,
  questionStates,
  quizBoard,
  quizInfo,
  quizQuestions,
  sessionContent,
  type V5PageKey,
} from "@/data/v5";
import { PageIntro, StatusPill, V5TopNav, v5Href } from "@/components/v5/shared";

export default function BoardPage({ pageKey }: { pageKey: V5PageKey }) {
  return (
    <main className="v5-board-page">
      <V5TopNav variant="board" active={pageKey} />
      <PageIntro variant="board" pageKey={pageKey} />
      {pageKey === "course-list" && <CourseListBoard />}
      {pageKey === "course-info" && <CourseInfoBoard />}
      {pageKey === "course-view" && <CourseViewBoard />}
      {pageKey === "quiz-view" && <QuizViewBoard />}
      {pageKey === "quiz-edit" && <QuizEditBoard />}
      {pageKey === "question-edit" && <QuestionBankBoard />}
    </main>
  );
}

function BoardCard({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="v5-board-card">
      <div className="v5-board-card-head">
        <h2>{title}</h2>
        {meta && <span>{meta}</span>}
      </div>
      {children}
    </article>
  );
}

function CourseListBoard() {
  return (
    <section className="v5-kanban">
      {boardColumns.map((column) => (
        <div key={column.id} className="v5-kanban-column">
          <div className="v5-kanban-head">
            <h2>{column.title}</h2>
            <StatusPill tone={column.tone as "info" | "success" | "neutral"}>
              {column.items.length}개
            </StatusPill>
          </div>
          {column.items.map((item) => (
            <Link
              href={v5Href("board", "course-info")}
              key={item.id}
              className="v5-course-task"
            >
              <strong>{item.title}</strong>
              <span>{item.category}</span>
              <small>
                학습 {item.studyPeriod[0]} - {item.studyPeriod[1]}
              </small>
            </Link>
          ))}
        </div>
      ))}
    </section>
  );
}

function CourseInfoBoard() {
  return (
    <section className="v5-board-grid two">
      <BoardCard title={courseInfo.title} meta={courseInfo.professor}>
        <div className="v5-decision-panel">
          <StatusPill tone="info">신청 가능</StatusPill>
          <p>{courseInfo.intro}</p>
          <dl>
            <div>
              <dt>신청기간</dt>
              <dd>{courseInfo.applyPeriod}</dd>
            </div>
            <div>
              <dt>학습기간</dt>
              <dd>{courseInfo.studyPeriod}</dd>
            </div>
            <div>
              <dt>수강료</dt>
              <dd>{courseInfo.price}</dd>
            </div>
          </dl>
          <Link href={v5Href("board", "course-view")} className="v5-primary-action">
            수강 보드로 이동
            <Icon name="chevronRight" size={16} />
          </Link>
        </div>
      </BoardCard>
      <BoardCard title="커리큘럼 보드" meta="10개 차시">
        <ol className="v5-curriculum-stack">
          {["1차시", "5차시", "9차시", "최종퀴즈"].map((label, index) => (
            <li key={label} className={label === "9차시" ? "current" : undefined}>
              <span>{label}</span>
              <strong>{index === 2 ? currentSession.title : "GMP 핵심 과정"}</strong>
              <StatusPill tone={label === "9차시" ? "warning" : "neutral"}>
                {label === "9차시" ? "현재 학습" : "대기"}
              </StatusPill>
            </li>
          ))}
        </ol>
      </BoardCard>
    </section>
  );
}

function CourseViewBoard() {
  return (
    <section className="v5-board-grid">
      {learningBoard.map((column) => (
        <div key={column.title} className="v5-kanban-column">
          <div className="v5-kanban-head">
            <h2>{column.title}</h2>
            <StatusPill>{column.activities.length}개</StatusPill>
          </div>
          {column.activities.map((activity) => (
            <div key={activity.name} className="v5-activity-task">
              <span className={`activity-icon ${activity.icon}`}>
                <Icon name={activity.icon === "quiz" ? "quiz" : activity.icon} size={18} />
              </span>
              <strong>{activity.name}</strong>
              <StatusPill tone={activity.status === "done" ? "success" : "neutral"}>
                {activity.status === "done" ? "완료" : "미완료"}
              </StatusPill>
            </div>
          ))}
        </div>
      ))}
      <BoardCard title="교안 미리보기" meta={course.title}>
        <div className="v5-reading-preview">
          {sessionContent.sections.map((section) => (
            <section key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.blocks[0]?.items[0]}</p>
            </section>
          ))}
        </div>
      </BoardCard>
    </section>
  );
}

function QuizViewBoard() {
  return (
    <section className="v5-board-grid three">
      {quizBoard.map((column) => (
        <BoardCard key={column.title} title={column.title}>
          <ul className="v5-check-list">
            {column.items.map((item) => (
              <li key={item}>
                <Icon name="check" size={15} />
                {item}
              </li>
            ))}
          </ul>
        </BoardCard>
      ))}
    </section>
  );
}

function QuizEditBoard() {
  return (
    <section className="v5-board-grid">
      {quizQuestions.map((question) => (
        <BoardCard key={question.no} title={`페이지 ${question.page}`} meta={`${question.points}점`}>
          <div className="v5-question-slot">
            <StatusPill tone="info">OX</StatusPill>
            <p>{question.text}</p>
            <div>
              <button type="button">배점 조정</button>
              <button type="button">문항 교체</button>
            </div>
          </div>
        </BoardCard>
      ))}
      <BoardCard title="퀴즈 상태">
        <div className="v5-score-box">
          <strong>{quizInfo.totalPoints}</strong>
          <span>총점 · {quizInfo.questionCount}문항</span>
        </div>
      </BoardCard>
    </section>
  );
}

function QuestionBankBoard() {
  return (
    <section className="v5-kanban">
      {questionStates.map((state) => (
        <div key={state.title} className="v5-kanban-column">
          <div className="v5-kanban-head">
            <h2>{state.title}</h2>
            <StatusPill tone={state.title === "검토 필요" ? "warning" : "neutral"}>
              {state.questions.length}개
            </StatusPill>
          </div>
          {state.questions.map((question) => (
            <div key={question.name} className="v5-question-task">
              <StatusPill tone={question.status === "초안" ? "warning" : "success"}>
                {question.status}
              </StatusPill>
              <strong>{question.name}</strong>
              <small>
                {question.createdBy} · {question.createdAt}
              </small>
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
