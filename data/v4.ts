/* v4 전용 mock — docs/v4_exploration.md §6의 새 데이터 개념을 구현한다.
   mock.ts는 basic/v2가 그대로 쓰므로 건드리지 않고, 여기서 재수출+확장한다. */

import { currentSession, quizQuestions, courseList } from "@/data/mock";
import type { Activity } from "@/data/mock";

export {
  course,
  currentSession,
  sessionContent,
  curriculum,
  quizInfo,
  footerInfo,
  lnbMenu,
  courseCategories,
  courseList,
  courseInfo,
} from "@/data/mock";
export type { CourseListItem } from "@/data/mock";

/* ================= ① 몰입 학습 — 플레이리스트 큐 ================= */

export interface V4Activity {
  id: string;
  order: number; // activityOrder — 배열 위치가 아닌 명시적 순서
  name: string;
  kind: "video" | "doc" | "quiz";
  duration: number; // activityDuration(분) — 진행바·남은 시간 계산
  status: Activity["status"]; // 초기값. 런타임 진행 상태는 FocusShell이 가진다
  summary: string; // 전환 카드에 보여줄 한 줄 소개
}

const durations = [2, 6, 3, 14, 12, 8, 5, 4, 1]; // 총 55분
const summaries = [
  "이번 차시에서 다룰 내용을 소개합니다.",
  "변경관리 실패가 실제 규제 이슈로 이어진 최근 사례를 봅니다.",
  "본강의 전에 현재 이해도를 가볍게 확인합니다.",
  "변경관리의 의미, 수행절차, 운영의 실제를 다룹니다.",
  "자율점검의 목적과 규제요건, 수행절차를 다룹니다.",
  "변경관리·자율점검의 심화 사례를 다룹니다.",
  "이번 차시 핵심 내용을 OX 3문항으로 확인합니다.",
  "핵심 내용을 교안으로 정리합니다.",
  "이번 차시를 마무리합니다.",
];
const ids = [
  "intro",
  "issue-today",
  "pre-quiz",
  "change-control",
  "self-inspection",
  "deep-dive",
  "quiz",
  "wrap-up",
  "outro",
];

export const learnQueue: V4Activity[] = [
  ...currentSession.activities,
  currentSession.outro,
].map((a, i) => ({
  id: ids[i],
  order: i + 1,
  name: a.name,
  kind: a.icon,
  duration: durations[i],
  status: a.status,
  summary: summaries[i],
}));

export const totalDuration = learnQueue.reduce((s, a) => s + a.duration, 0);

/* 활동 사이 삽입되는 1문항 확인 퀴즈 — 세그먼트 후 저부담 인출 연습(§1.3) */
export interface InlineQuiz {
  afterActivityId: string; // 이 활동이 끝난 전환 화면에 삽입
  question: string;
  answer: "O" | "X";
  explain: string;
  sourceAnchor: string; // 교안(sessionContent) heading의 DOM id
}

export const inlineQuizzes: InlineQuiz[] = [
  {
    afterActivityId: "change-control",
    question:
      "변경관리는 변경을 먼저 적용한 뒤 품질 영향을 사후에 평가하는 절차이다.",
    answer: "X",
    explain:
      "변경관리는 변경적용 '전에' 위험성과 영향성을 사전 평가하는 절차입니다.",
    sourceAnchor: "v4-anchor-변경관리",
  },
  {
    afterActivityId: "self-inspection",
    question:
      "자율점검에서 확인된 지적사항의 개선 대책은 CAPA 시스템의 일환으로 관리한다.",
    answer: "O",
    explain: "지적사항 개선 대책은 CAPA 시스템 일환으로 관리·운영합니다.",
    sourceAnchor: "v4-anchor-자율점검",
  },
];

/* 이탈 후 재진입 위치 — localStorage("v4:resume")에 저장되는 형태 */
export interface ResumePoint {
  activityId: string;
  offsetLabel: string; // "3:12 지점" 같은 표시용 문자열 (mock)
}

export const RESUME_STORAGE_KEY = "v4:resume";

export const defaultResumePoint: ResumePoint = {
  activityId: "pre-quiz",
  offsetLabel: "시작 지점",
};

/* ================= ② 워크스페이스 — 문항 전문 데이터 ================= */

export type QuestionStatus = "draft" | "ready";

export interface SourceRef {
  label: string; // "교안 · 변경관리의 의미"
  anchor: string; // 교안 heading DOM id
  excerpt: string; // 근거 원문 발췌
}

export interface WorkspaceQuestion {
  id: string;
  no: number;
  type: "OX";
  name: string;
  fullText: string;
  choices: readonly ["O", "X"];
  answer: "O" | "X";
  points: number;
  version: string;
  status: QuestionStatus;
  origin: "manual" | "ai";
  inQuiz: boolean; // 현재 퀴즈(사전퀴즈)에 담겨 있는가 — 은행↔퀴즈 듀얼 패널의 상태
  page?: number;
  createdBy: string;
  createdAt: string;
  sourceRef?: SourceRef; // AI 초안의 근거 (§3.3 근거 강제)
}

const OX = ["O", "X"] as const;

/* 기존 quizQuestions 3개 → ready + inQuiz */
export const workspaceQuestions: WorkspaceQuestion[] = [
  ...quizQuestions.map((q, i) => ({
    id: `q-${q.no}`,
    no: q.no,
    type: "OX" as const,
    name: [
      "변경관리 사후보고 가능 여부",
      "변경관리 프로세스의 품질 영향 평가",
      "자율점검 지적사항의 CAPA 관리",
    ][i],
    fullText: q.text,
    choices: OX,
    answer: (i === 0 ? "X" : "O") as "O" | "X",
    points: parseFloat(q.points),
    version: ["v1", "v1", "v2"][i],
    status: "ready" as const,
    origin: "manual" as const,
    inQuiz: true,
    page: q.page,
    createdBy: "홍민주",
    createdAt: ["2026.06.15 10:12", "2026.06.15 10:14", "2026.06.15 10:17"][i],
  })),
  /* 은행 전용(퀴즈 미포함) 문항 */
  {
    id: "q-bank-1",
    no: 4,
    type: "OX",
    name: "변경관리 운영기준 문서화 의무",
    fullText:
      "변경관리 운영기준을 수립하고 수행기록을 문서화하는 것은 권장사항일 뿐 의무는 아니다.",
    choices: OX,
    answer: "X",
    points: 10,
    version: "v1",
    status: "ready",
    origin: "manual",
    inQuiz: false,
    createdBy: "홍민주",
    createdAt: "2026.06.18 14:02",
  },
  {
    id: "q-bank-2",
    no: 5,
    type: "OX",
    name: "자율점검과 규제기관 실사의 관계",
    fullText:
      "자율점검의 사전준비 및 수행과정은 규제기관의 실사와 유사하게 진행한다.",
    choices: OX,
    answer: "O",
    points: 10,
    version: "v1",
    status: "ready",
    origin: "manual",
    inQuiz: false,
    createdBy: "홍민주",
    createdAt: "2026.06.18 14:05",
  },
  {
    id: "q-bank-3",
    no: 6,
    type: "OX",
    name: "변경 후 유효성 평가 생략 가능 여부",
    fullText: "경미한 변경의 경우 변경 후 유효성 평가는 생략할 수 있다.",
    choices: OX,
    answer: "X",
    points: 10,
    version: "v1",
    status: "ready",
    origin: "manual",
    inQuiz: false,
    createdBy: "홍민주",
    createdAt: "2026.06.20 09:41",
  },
];

/* ③-3 AI 초안 배치 — "이 차시 교안으로 OX 문항 3개 초안" 실행 결과 (canned) */
export const aiDraftBatch: Omit<WorkspaceQuestion, "no">[] = [
  {
    id: "q-ai-1",
    type: "OX",
    name: "[초안] 변경관리의 법적 지위",
    fullText:
      "변경관리는 약사 관련 법규에서 의약품 제조업체가 반드시 준수하여야 할 사항이다.",
    choices: OX,
    answer: "O",
    points: 10,
    version: "초안",
    status: "draft",
    origin: "ai",
    inQuiz: false,
    createdBy: "AI 초안",
    createdAt: "방금 전",
    sourceRef: {
      label: "교안 · 변경관리의 의미",
      anchor: "v4-anchor-변경관리",
      excerpt:
        "변경관리는 약사 관련 법규에서 의약품 제조업체에서 반드시 준수하여야 할 사항",
    },
  },
  {
    id: "q-ai-2",
    type: "OX",
    name: "[초안] 위험성 기반 변경검토",
    fullText:
      "변경검토 단계에서는 법적 규제 측면, 제품품질 영향성 등의 기준에 따라 위험성 기반 접근방법으로 조치를 수행한다.",
    choices: OX,
    answer: "O",
    points: 10,
    version: "초안",
    status: "draft",
    origin: "ai",
    inQuiz: false,
    createdBy: "AI 초안",
    createdAt: "방금 전",
    sourceRef: {
      label: "교안 · 변경관리 운영의 실제",
      anchor: "v4-anchor-변경관리",
      excerpt:
        "변경검토 단계에서 법적 규제 측면, 제품품질 영향성 등의 기준에 따라 위험성 기반 접근방법(등급화 등)으로 적절한 조치 수행",
    },
  },
  {
    id: "q-ai-3",
    type: "OX",
    name: "[초안] 자율점검의 주체",
    fullText:
      "자율점검은 규제기관이 제조소에 대해 점검·평가하는 활동을 말한다.",
    choices: OX,
    answer: "X",
    points: 10,
    version: "초안",
    status: "draft",
    origin: "ai",
    inQuiz: false,
    createdBy: "AI 초안",
    createdAt: "방금 전",
    sourceRef: {
      label: "교안 · 자율점검의 목적과 의의",
      anchor: "v4-anchor-자율점검",
      excerpt: "실사 관점에서 업체 스스로 제조소에 대해 점검 평가",
    },
  },
];

/* ================= ③ AI 레이어 — 대화 목업 ================= */

export interface ChatMessage {
  role: "user" | "assistant";
  text: string;
  sourceRef?: Pick<SourceRef, "label" | "anchor">;
  refusal?: boolean; // 근거 없음 → 거절 응답 (§3.3 근거 강제)
}

export interface ChatScenario {
  triggers: string[]; // 사용자 입력에 이 키워드가 있으면 매칭
  thread: ChatMessage[];
}

/* ③-2 학습 중 컨텍스트 Q&A — 현재 차시 교안 텍스트 근거 한정 */
export const qaScenarios: ChatScenario[] = [
  {
    triggers: ["차이", "변경관리", "일탈"],
    thread: [
      {
        role: "assistant",
        text: "변경관리는 '계획된' 변경을 적용하기 전에 위험성과 영향성을 사전 평가·조치하는 절차입니다. 반면 일탈관리는 이미 발생한 '계획되지 않은' 이탈을 다루는 절차로, 이번 차시 교안은 변경관리를 다룹니다. 교안 기준으로 변경관리의 핵심은 ① 사전 평가 ② 승인절차 ③ 변경 후 유효성 평가입니다.",
        sourceRef: { label: "교안 · 변경관리의 의미", anchor: "v4-anchor-변경관리" },
      },
    ],
  },
  {
    triggers: ["자율점검", "절차", "capa", "지적"],
    thread: [
      {
        role: "assistant",
        text: "교안에 따르면 자율점검은 실사 관점에서 업체 스스로 제조소를 점검·평가하는 활동입니다. 수행과정은 규제기관 실사와 유사하게 진행하며, 확인된 지적사항의 개선 대책은 CAPA 시스템의 일환으로 관리·운영합니다.",
        sourceRef: { label: "교안 · 자율점검(Self Inspection)", anchor: "v4-anchor-자율점검" },
      },
    ],
  },
];

/* 근거 없는 질문에 대한 거절 응답 — 규제교육 도메인에서 환각 방지가 전제(§3.3) */
export const qaFallback: ChatMessage = {
  role: "assistant",
  text: "죄송합니다. 이 질문은 현재 차시 교안에서 근거를 찾을 수 없어 답변하지 않습니다. GMP 법규·기준에 대한 부정확한 답변을 드리지 않기 위한 정책입니다. 교안 원문을 직접 확인하시거나, 강의 Q&A에 질문을 남겨 주세요.",
  sourceRef: { label: "교안 원문 보기", anchor: "v4-anchor-변경관리" },
  refusal: true,
};

export const qaSuggestions = [
  "변경관리랑 일탈관리 차이가 뭐야?",
  "자율점검 지적사항은 어떻게 관리해?",
  "GMP 인증 수수료는 얼마야?", // 교안 밖 질문 → 거절 시연
];

/* ③-1 자연어 탐색 — 이수현황 데이터(v3 §4 completionStatus 재사용) */
export interface CompletionStatus {
  courseId: number;
  title: string;
  required: boolean; // 법정의무교육 여부
  deadline: string;
  progress: number; // 0~100
  status: "완료" | "진행중" | "미시작";
}

export const completionStatus: CompletionStatus[] = [
  {
    courseId: 8,
    title: courseList[7].title, // [법정의무교육] 제조 시 환경에 따른 방호체계
    required: true,
    deadline: "2026.07.11",
    progress: 40,
    status: "진행중",
  },
  {
    courseId: 1,
    title: courseList[0].title,
    required: false,
    deadline: "2026.07.31",
    progress: 85,
    status: "진행중",
  },
  {
    courseId: 6,
    title: courseList[5].title,
    required: false,
    deadline: "2026.06.12",
    progress: 100,
    status: "완료",
  },
];

export interface AiSearchScenario {
  keywords: string[];
  answer: string;
  courseIds: number[];
}

export const aiSearchScenarios: AiSearchScenario[] = [
  {
    keywords: ["꼭", "들어야", "의무", "필수", "올해"],
    answer:
      "이수현황 기준으로, 올해 안에 반드시 이수해야 하는 교육은 법정의무교육 1건입니다. '[법정의무교육] 제조 시 환경에 따른 방호체계'가 진도 40%이고 학습 마감이 2026.07.11로 이틀 남았습니다.",
    courseIds: [8],
  },
  {
    keywords: ["진행", "듣던", "수강중", "이어서"],
    answer:
      "현재 진행 중인 교육은 2건입니다. 마감이 가까운 순서로 정렬했습니다.",
    courseIds: [8, 1],
  },
  {
    keywords: ["완료", "수료", "끝낸"],
    answer: "지금까지 수료를 완료한 교육은 1건입니다.",
    courseIds: [6],
  },
];

export const aiSearchFallback = {
  answer:
    "질문과 정확히 일치하는 이수현황 데이터를 찾지 못했습니다. 아래에 전체 강좌 목록을 안내해 드립니다 — 원하시는 과정을 직접 확인해 주세요.",
  courseIds: [8, 1, 6],
};

export const AI_CAVEAT =
  "AI 답변은 목업 데이터 기반 시연입니다. 정확한 이수 기준은 교육수료확인 메뉴에서 확인하세요.";
