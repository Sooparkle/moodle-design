import {
  course,
  courseInfo,
  courseList,
  currentSession,
  curriculum,
  questionBank,
  quizInfo,
  quizQuestions,
  sessionContent,
} from "@/data/mock";

export {
  course,
  courseInfo,
  courseList,
  currentSession,
  curriculum,
  questionBank,
  quizInfo,
  quizQuestions,
  sessionContent,
};

export type V5Variant = "board" | "console";
export type V5PageKey =
  | "course-list"
  | "course-info"
  | "course-view"
  | "quiz-view"
  | "quiz-edit"
  | "question-edit";

export interface V5PageMeta {
  key: V5PageKey;
  no: string;
  title: string;
  shortTitle: string;
  original: string;
  boardIdea: string;
  consoleIdea: string;
}

export const v5Pages: V5PageMeta[] = [
  {
    key: "course-list",
    no: "02",
    title: "강의 목록",
    shortTitle: "강의목록",
    original: "/local/course/list.php",
    boardIdea: "강좌를 신청/진행/마감 상태 보드로 나누고 다음 행동을 바로 노출",
    consoleIdea: "카탈로그를 운영 테이블로 바꾸고 필터·정렬·상태 점검을 전면화",
  },
  {
    key: "course-info",
    no: "05",
    title: "강의 상세",
    shortTitle: "강의상세",
    original: "/local/course/info.php?id=61",
    boardIdea: "상세 정보를 수강 결정 보드로 재배치하고 신청 CTA를 고정",
    consoleIdea: "강의 메타·일정·커리큘럼을 검수 콘솔처럼 한 화면에 압축",
  },
  {
    key: "course-view",
    no: "01",
    title: "강의(수강)",
    shortTitle: "수강",
    original: "/course/view.php?id=61",
    boardIdea: "차시와 활동을 학습 칸반으로 만들고 완료 흐름을 시각화",
    consoleIdea: "차시 활동, 교안, 진도 상태를 운영 로그형 패널로 동시 표시",
  },
  {
    key: "quiz-view",
    no: "03",
    title: "퀴즈 보기",
    shortTitle: "퀴즈보기",
    original: "/mod/quiz/view.php?id=612",
    boardIdea: "응시 전 확인사항을 준비/응시/결과 보드로 정리",
    consoleIdea: "퀴즈 설정값과 문항 구성을 검수 테이블로 보여줌",
  },
  {
    key: "quiz-edit",
    no: "04",
    title: "퀴즈 편집",
    shortTitle: "퀴즈편집",
    original: "/mod/quiz/edit.php?cmid=612",
    boardIdea: "문항을 페이지별 슬롯 보드로 놓고 배점/상태를 드래그 작업처럼 표현",
    consoleIdea: "문항 편집을 고밀도 테이블+우측 속성 패널로 압축",
  },
  {
    key: "question-edit",
    no: "06",
    title: "질문 은행",
    shortTitle: "질문은행",
    original: "/question/edit.php?cmid=616",
    boardIdea: "문항을 준비됨/검토필요/퀴즈포함 상태 보드로 관리",
    consoleIdea: "질문 은행을 검색·필터·일괄작업 중심 데이터 그리드로 구성",
  },
];

export const boardColumns = [
  {
    id: "open",
    title: "신청 가능",
    tone: "info",
    items: courseList.filter((item) => item.applying).slice(0, 4),
  },
  {
    id: "active",
    title: "진행 중",
    tone: "success",
    items: courseList.filter((item) => item.id === 1 || item.id === 8),
  },
  {
    id: "closed",
    title: "마감/보관",
    tone: "neutral",
    items: courseList.filter((item) => !item.applying).slice(0, 4),
  },
];

export const learningBoard = [
  {
    title: "준비",
    activities: currentSession.activities.slice(0, 3),
  },
  {
    title: "핵심 학습",
    activities: currentSession.activities.slice(3, 6),
  },
  {
    title: "확인/정리",
    activities: [...currentSession.activities.slice(6), currentSession.outro],
  },
];

export const quizBoard = [
  {
    title: "준비",
    items: ["퀴즈 열림", quizInfo.grading, `최대 성적 ${quizInfo.maxGrade}`],
  },
  {
    title: "응시",
    items: [`문항 ${quizInfo.questionCount}개`, `총점 ${quizInfo.totalPoints}`, "질문 섞기 꺼짐"],
  },
  {
    title: "결과",
    items: ["최고 점수 반영", "재응시 정책 확인", "성적부 반영 대기"],
  },
];

export const questionStates = [
  {
    title: "퀴즈 포함",
    questions: questionBank.questions.slice(0, 2),
  },
  {
    title: "은행 보관",
    questions: questionBank.questions.slice(2),
  },
  {
    title: "검토 필요",
    questions: [
      {
        type: "OX",
        name: "변경관리 운영기준 문서화 의무",
        status: "초안",
        version: "draft",
        createdBy: "AI 초안",
        createdAt: "방금 전",
      },
    ],
  },
];

export const consoleMetrics = [
  { label: "신청 가능", value: String(courseList.filter((c) => c.applying).length) },
  { label: "문항 수", value: String(quizQuestions.length) },
  { label: "현재 차시", value: `${currentSession.no}차시` },
  { label: "퀴즈 총점", value: quizInfo.totalPoints },
];

export const consoleAlerts = [
  "신청 마감이 지난 강좌가 목록에 함께 노출됩니다.",
  "사전퀴즈 문항 3개가 모두 같은 배점입니다.",
  "질문 은행 범주명이 길어 운영 화면에서 축약 처리가 필요합니다.",
];
