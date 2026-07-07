/* 스크린샷(site-analysis/screenshots) 기준 한국어 mock 데이터 */

export const course = {
  title: "의약품 제조 및 품질 관리기준",
  professor: "홍민주",
};

export const lnbMenu = [
  "강좌신청",
  "구시스템 연동 테스트",
  "교육수료확인",
  "모의고사",
  "교수소개",
  "역량로드맵",
];

/* ---------------- 강의(수강) ---------------- */

export type ActivityStatus = "done" | "todo" | "manual";

export interface Activity {
  name: string;
  icon: "video" | "quiz" | "doc";
  status: ActivityStatus; // done=완료, todo=미완료, manual=완료로 표시(수동 완료)
}

export const sessionFilters = [
  "모두",
  "1차",
  "2차",
  "3차",
  "4차",
  "5차",
  "6차",
  "7차",
  "8차",
  "9차",
  "10차",
];

export const currentSession = {
  no: 9,
  title: "9차시 변경관리와 자율점검",
  activities: [
    { name: "Intro", icon: "video", status: "todo" },
    { name: "이슈 투데이", icon: "video", status: "todo" },
    { name: "사전퀴즈", icon: "quiz", status: "manual" },
    { name: "1. 변경관리", icon: "video", status: "todo" },
    { name: "2. 자율점검", icon: "video", status: "todo" },
    { name: "심화학습", icon: "video", status: "todo" },
    { name: "Quiz", icon: "quiz", status: "manual" },
    { name: "핵심 마무리", icon: "doc", status: "manual" },
  ] as Activity[],
  outro: { name: "Outro", icon: "video", status: "todo" } as Activity,
};

export const sessionContent = {
  sections: [
    {
      heading: "변경관리(Change Control)",
      blocks: [
        {
          subheading: "변경관리의 의미",
          items: [
            "의약품에 대한 변경적용 시 발생 가능한 위험성 및 영향성을 사전에 파악·조치하여 의약품의 안전성, 유효성, 안정성을 유지하고 궁극적으로 환자의 안전 확보를 위하여 절차와 기준을 수립하여 체계적으로 수행하는 것",
            "변경관리는 약사 관련 법규에서 의약품 제조업체에서 반드시 준수하여야 할 사항",
          ],
        },
        {
          subheading: "변경관리의 수행절차와 방법",
          items: [
            "변경관리 운영기준 수립 및 수행기록 문서화",
            "승인절차에 따른 변경관리",
            "변경에 수반하는 관련 조치 수행",
            "변경 후 유효성 평가",
          ],
        },
        {
          subheading: "변경관리 운영의 실제",
          items: [
            "변경검토 단계에서 법적 규제 측면, 제품품질 영향성 등의 기준에 따라 위험성 기반 접근방법(등급화 등)으로 적절한 조치 수행",
            "변경실시의 합리적 수행 증명",
          ],
        },
      ],
    },
    {
      heading: "자율점검(Self Inspection)",
      blocks: [
        {
          subheading: "자율점검의 목적과 의의",
          items: [
            "실사 관점에서 업체 스스로 제조소에 대해 점검 평가",
            "개선조치가 필요한 경우 계획 수립·진행을 통해 현행 법규 준수 및 자사 의약품 GMP 운영상태를 지속적으로 개선",
          ],
        },
        {
          subheading: "자율점검의 규제요건 및 수행절차와 방법",
          items: [
            "의약품 GMP 기준에 미흡한 부분 파악을 위한 대상 범위 선정",
            "사전준비 및 수행과정은 규제기관의 실사와 유사하게 진행",
          ],
        },
        {
          subheading: "자율점검 운영의 실제",
          items: [
            "자율점검에서 확인된 지적사항에 대한 개선 대책은 CAPA 시스템 일환으로 관리 운영",
            "해당 지적사항이 개선 대책에서 수립된 일정 및 조치방법으로 이행될 수 있도록 함",
          ],
        },
      ],
    },
  ],
};

/* ---------------- 강의 목록 (카탈로그) ---------------- */

export interface CourseListItem {
  id: number;
  title: string;
  category: string;
  applying: boolean; // true=신청기간, false=신청마감
  applyPeriod: [string, string];
  studyPeriod: [string, string];
  totalTime: string;
  sessions: number;
  thumb: number; // placeholder 색 변형 인덱스
}

export const courseCategories = [
  { name: "전체보기", active: true },
  { name: "제조(수입)관리자" },
  { name: "제약마케팅" },
  { name: "MR인증 시험" },
  { name: "E-learning" },
  { name: "Category child 1" },
  { name: "Category child 2" },
  {
    name: "수료과정",
    children: ["연구개발과정", "GMP", "인허가", "보험약가", "Data Intergrity", "GBD 과정"],
  },
];

export const courseList: CourseListItem[] = [
  {
    id: 1,
    title: "Test certificate case #1",
    category: "GMP",
    applying: true,
    applyPeriod: ["2026.06.09 12:59", "2026.07.31 23:59"],
    studyPeriod: ["2026.06.09 12:59", "2026.07.31 23:59"],
    totalTime: "12:00:00",
    sessions: 2,
    thumb: 0,
  },
  {
    id: 2,
    title: "Test certificate case #2",
    category: "GMP",
    applying: true,
    applyPeriod: ["2026.06.09 13:00", "2026.07.31 11:00"],
    studyPeriod: ["2026.06.09 13:00", "2026.07.31 11:00"],
    totalTime: "16:00:00",
    sessions: 2,
    thumb: 1,
  },
  {
    id: 3,
    title: "Test certification case #1",
    category: "GMP",
    applying: true,
    applyPeriod: ["2026.06.08 16:36", "2026.07.31 23:59"],
    studyPeriod: ["2026.06.08 16:36", "2026.07.31 23:59"],
    totalTime: "00:00:00",
    sessions: 2,
    thumb: 2,
  },
  {
    id: 4,
    title: "Test certification case #2",
    category: "GMP",
    applying: true,
    applyPeriod: ["2026.06.08 16:43", "2026.07.31 23:59"],
    studyPeriod: ["2026.06.08 16:43", "2026.07.31 23:59"],
    totalTime: "00:00:00",
    sessions: 2,
    thumb: 3,
  },
  {
    id: 5,
    title: "(주)지명컨설팅 결제 테스트 과정(일반, 온라인)",
    category: "E-learning",
    applying: true,
    applyPeriod: ["2026.06.17 11:29", "2026.07.11 11:29"],
    studyPeriod: ["2026.06.17 11:29", "2026.07.11 11:29"],
    totalTime: "00:00:00",
    sessions: 11,
    thumb: 4,
  },
  {
    id: 6,
    title: "[1차] GMP 개론",
    category: "GMP",
    applying: false,
    applyPeriod: ["2026.06.10 11:37", "2026.06.12 11:37"],
    studyPeriod: ["2026.06.10 11:37", "2026.06.12 11:37"],
    totalTime: "16:00:00",
    sessions: 1,
    thumb: 5,
  },
  {
    id: 7,
    title: "[test] 실사대응 테스트",
    category: "E-learning",
    applying: false,
    applyPeriod: ["2026.05.28 12:14", "2026.06.06 12:14"],
    studyPeriod: ["2026.05.28 12:14", "2026.06.06 12:14"],
    totalTime: "00:00:00",
    sessions: 10,
    thumb: 0,
  },
  {
    id: 8,
    title: "[법정의무교육] 제조 시 환경에 따른 방호체계",
    category: "Category child 1",
    applying: false,
    applyPeriod: ["2026.05.20 19:24", "2026.06.30 19:24"],
    studyPeriod: ["2026.05.20 19:24", "2026.07.11 19:24"],
    totalTime: "00:00:00",
    sessions: 10,
    thumb: 1,
  },
  {
    id: 9,
    title: "Certification case #01",
    category: "Category child 1",
    applying: false,
    applyPeriod: ["2026.05.11 19:35", "2026.05.12 23:59"],
    studyPeriod: ["2026.05.11 19:35", "2026.05.20 23:59"],
    totalTime: "00:00:18",
    sessions: 12,
    thumb: 2,
  },
  {
    id: 10,
    title: "Certification case #02",
    category: "GMP",
    applying: false,
    applyPeriod: ["2026.03.03 00:00", "2026.05.07 23:58"],
    studyPeriod: ["2026.03.03 00:00", "2026.08.31 23:59"],
    totalTime: "00:00:18",
    sessions: 10,
    thumb: 3,
  },
  {
    id: 11,
    title: "Course test",
    category: "Category child 2",
    applying: false,
    applyPeriod: ["2026.05.26 11:19", "2026.06.30 11:17"],
    studyPeriod: ["2026.05.26 11:19", "2026.06.30 11:17"],
    totalTime: "00:00:00",
    sessions: 4,
    thumb: 4,
  },
  {
    id: 12,
    title: "Course-test 1",
    category: "Category child 1",
    applying: false,
    applyPeriod: ["2026.05.26 11:19", "2026.06.30 11:17"],
    studyPeriod: ["2026.05.26 11:19", "2026.06.30 11:17"],
    totalTime: "12:00:00",
    sessions: 4,
    thumb: 5,
  },
];

/* ---------------- 강의 상세 ---------------- */

export const courseInfo = {
  title: course.title,
  professor: course.professor,
  applyPeriod: "2026.06.15 09:38 - 2036.06.15 09:38",
  studyPeriod: "2026.06.15 09:38 - 2036.06.15 09:38",
  totalTime: "04:19:01",
  priceNonMember: "0 원",
  priceMember: "0 원",
  price: "0 원",
  intro: "의약품 제조 및 품질 관리기준",
  bookInfo: "본 강의는 별도의 교재를 제공하지 않습니다.",
};

export interface CurriculumSession {
  title: string;
  items: string[];
}

export const curriculum: CurriculumSession[] = [
  {
    title: "1차시 GMP 조직 및 종업원 교육, 훈련",
    items: ["Intro", "이슈 투데이", "사전퀴즈", "참조", "1. 조직", "2. 교육 및 훈련", "심화학습", "Quiz", "핵심 마무리", "Outro"],
  },
  {
    title: "2차시 의약품 제조시설 및 제조환경관리",
    items: ["Intro", "이슈 튜데이", "사전퀴즈", "1. 시설 디자인 및 관리", "2. 기계 및 설비 관리", "3. 자동화장치 등의 관리", "4. 환경관리", "심화학습", "Quiz", "핵심 마무리", "Outro"],
  },
  {
    title: "3차시 4대 기준서 작성 및 문서관리",
    items: ["Intro", "이슈 투데이", "사전퀴즈", "1. 개요", "2. 기준서", "3. 문서관리", "심화학습", "Quiz", "핵심 마무리", "Outro"],
  },
  {
    title: "4차시 적격성평가와 밸리데이션",
    items: ["Intro", "이슈 튜데이", "사전퀴즈", "1. 개요 및 정의", "2. 적격성평가", "3. 밸리데이션", "심화학습", "Quiz", "핵심 마무리", "Outro"],
  },
  {
    title: "5차시 의약품 품질관리",
    items: ["Intro", "이슈 투데이", "사전퀴즈", "1. 시험관리", "2. 검체채취 및 검체관리", "3. 분석장비의 관리", "4. 안정성시험", "5. 제품품질평가", "심화학습", "Quiz", "핵심 마무리", "Outro"],
  },
  {
    title: "6 차시 의약품 제조관리와 원자재 및 제품의 관리",
    items: ["Intro", "이슈 투데이", "사전퀴즈", "1. 입고관리", "2. 보관관리", "3. 출고관리", "심화학습", "Quiz", "핵심 마무리", "Outro"],
  },
  {
    title: "7차시 의약품 제조와 제조위생관리",
    items: ["Intro", "이슈 투데이", "사전퀴즈", "1. 의약품 제조 및 품질", "2. 제조위생관리 절차", "심화학습", "Quiz", "핵심 마무리", "Outro"],
  },
  {
    title: "8차시 불만처리와 제품회수",
    items: ["Intro", "이슈 투데이", "사전퀴즈", "1. 불만처리", "2. 제품회수", "심화학습", "Quiz", "핵심 마무리", "Outro"],
  },
  {
    title: "9차시 변경관리와 자율점검",
    items: ["Intro", "이슈 투데이", "사전퀴즈", "1. 변경관리", "2. 자율점검", "심화학습", "Quiz", "핵심 마무리", "Outro"],
  },
  {
    title: "최종퀴즈",
    items: ["최종퀴즈"],
  },
];

/* ---------------- 퀴즈 ---------------- */

export const quizTabs = ["퀴즈", "설정", "질문들", "결과", "질문 은행", "더"];
export const courseViewTabs = ["강좌", "설정", "참여자", "보고서", "더"];

export const quizInfo = {
  name: "사전퀴즈",
  session: "9차시 변경관리와 자율점검",
  grading: "채점 방법: 최고 점수",
  open: "이 퀴즈는 열려 있음",
  questionCount: 3,
  maxGrade: "10.00",
  totalPoints: "30.00",
};

export interface QuizQuestion {
  no: number;
  page: number;
  text: string;
  points: string;
  version: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    no: 1,
    page: 1,
    text: "의약품 제조 공정에서 변경사항이 발생되는 경우, 현장 실무자가 우선 실제 변경을 적용한 후 사후에 보고하여도 무방하다.",
    points: "10.00",
    version: "항상 최신",
  },
  {
    no: 2,
    page: 2,
    text: "변경관리 프로세스는 변경적용 시 해당 변경으로 인하여 의약품 품질 측면에서 영향이 있는지 사전에 평가하는 절차이다.",
    points: "10.00",
    version: "항상 최신",
  },
  {
    no: 3,
    page: 3,
    text: "자율점검에서 확인된 지적사항에 대한 개선 대책은 CAPA 시스템의 일환으로 관리·운영한다.",
    points: "10.00",
    version: "항상 최신",
  },
];

/* ---------------- 질문 은행 ---------------- */

export const questionBank = {
  category: "의약품 제조 및 품질 관리기준1781484022 의 기본설정",
  sharedNote:
    "질문의 기본 범주가 문맥 '의약품 제조 및 품질 관리기준1781484022'에서 공유되었습니다.",
  tagNote: "태그 필터가 적용되지 않았습니다.",
  questions: [
    {
      type: "OX",
      name: "변경관리 사후보고 가능 여부",
      status: "준비됨",
      version: "v1",
      createdBy: "홍민주",
      createdAt: "2026.06.15 10:12",
    },
    {
      type: "OX",
      name: "변경관리 프로세스의 품질 영향 평가",
      status: "준비됨",
      version: "v1",
      createdBy: "홍민주",
      createdAt: "2026.06.15 10:14",
    },
    {
      type: "OX",
      name: "자율점검 지적사항의 CAPA 관리",
      status: "준비됨",
      version: "v2",
      createdBy: "홍민주",
      createdAt: "2026.06.15 10:17",
    },
  ],
};

/* ---------------- 사이드바 위젯 ---------------- */

export const classroomFunctions = [
  { name: "강좌 이수설정", icon: "grad" },
  { name: "참여자 목록", icon: "list" },
  { name: "그룹 설정", icon: "group" },
  { name: "수료증 발급 기준", icon: "cert" },
  { name: "문자발송", icon: "mail" },
];

export const classroomMenu = [
  { name: "강의목록", icon: "list" },
  { name: "강의 공지", icon: "notice" },
  { name: "강의 자료실", icon: "folder" },
  { name: "강의 Q&A", icon: "qna" },
  { name: "강의 교안", icon: "doc" },
  { name: "출석부", icon: "attend" },
  { name: "성적부", icon: "grade" },
];

export const calendarLegend = [
  { name: "사이트 이벤트 숨기기", color: "var(--info-primary)" },
  { name: "범주 이벤트 숨기기", color: "var(--primitive-redpurple)" },
  { name: "강의 이벤트 숨기기", color: "var(--danger-primary)" },
  { name: "그룹 이벤트 숨기기", color: "var(--success-primary)" },
  { name: "사용자 이벤트 숨기기", color: "var(--primitive-skyblue)" },
  { name: "다른 이벤트 숨기기", color: "var(--warning-primary)" },
];

export const footerInfo = {
  org: "한국제약바이오협회",
  lines: [
    "대표 : 노연홍",
    "주소 : 서울특별시 서초구 효령로 161(방배동) 한국제약바이오협회",
    "전화 : 02-6301-2140, 2141, 2142, 2148",
    "이메일 : edu@kpbma.or.kr",
    "사업자등록번호 : 114-82-02958",
    "통신판매업허가 : 제2024-서울서초-4327호",
    "호스팅서비스제공자 : (주)INTUBE",
  ],
  copyright: "Copyright ⓒ kpbma. All Right Reserved",
  csTel: "02-6301-2101",
  csHours: ["월-금 09:00~18:00", "토, 일요일 휴무"],
};
