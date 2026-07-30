/* discuss-write 목데이터. 타입·구성 요건 근거: docs/feature_discusswrite_plan.md §11.3 */

/** 개인 상태 11단계 (§3.1) — 순서가 곧 진행 순서 */
export type PersonalState =
  | "not_started"
  | "watching"
  | "drafting"
  | "draft_submitted"
  | "reviewing"
  | "review_done"
  | "discussing"
  | "discussion_done"
  | "revising"
  | "final_submitted"
  | "feedback_done";

export interface Learner {
  id: string;
  name: string;
  groupId: string;
  state: PersonalState;
  late?: boolean; // 지각 제출자 (§3.2)
  substitute?: boolean; // 예비 학습자(대체 글 저자) — 정규 5인 로스터 밖의 보조 인원
  /* 타임스탬프 5종 (§3.1) — 미도달 단계는 undefined */
  startedAt?: string;
  submittedAt?: string;
  reviewCompletedAt?: string;
  discussionCompletedAt?: string;
  finalSubmittedAt?: string;
}

export interface Group {
  id: string;
  name: string;
  memberIds: string[];
  status: "normal" | "short"; // short = 인원 부족 (§3.2)
}

export interface TimestampQuote {
  time: string; // "08:32"
  videoSummary: string;
  myJudgement: string;
  linkedTo?: "evidence1" | "evidence2";
}

export interface DraftPost {
  id: string;
  learnerId: string;
  version: 1 | 2 | 3; // V1 토론 전 / V2 토론 후 / V3 피드백 반영 (§4.4)
  claim: string;
  evidence1: string;
  evidence2: string;
  unclearPoint: string;
  counterView: string;
  question: string;
  quotes: TimestampQuote[];
  submittedAt?: string;
  late?: boolean;
}

export interface PeerReview {
  id: string;
  reviewerId: string;
  targetPostId: string;
  summary: string; // 상대 주장을 내 말로 요약 (§4.2)
  strongestEvidence: string;
  weakLink: string;
  missedCounterexample: string;
  questionForDiscussion: string;
  done: boolean;
}

export type DiscussionTag =
  | "claim"
  | "evidence"
  | "question"
  | "counterexample"
  | "summary"
  | "position_change";

export interface DiscussionPost {
  id: string;
  groupId: string;
  authorId: string;
  tag?: DiscussionTag; // 선택형 (§4.3)
  body: string;
  createdAt: string;
  replyTo?: string;
}

export interface SummaryBoard {
  groupId: string;
  agreed: string;
  disagreed: string;
  evidenceToCheck: string;
  issuesForFinal: string;
  lastEditedBy: string;
}

export const DISCUSSION_TAG_LABEL: Record<DiscussionTag, string> = {
  claim: "주장",
  evidence: "근거",
  question: "질문",
  counterexample: "반례",
  summary: "요약",
  position_change: "입장 수정",
};

/* ============================================================
   학습자 5명(§11.3 구성 요건): 최종 제출 2 · 토론 중 1 · 미제출 1 · 지각 1
   + 예비 학습자(대체 글 저자) 1명은 정규 로스터 밖에 별도 유지
   ============================================================ */
export const learners: Learner[] = [
  {
    id: "L1",
    name: "김도윤",
    groupId: "G1",
    state: "final_submitted",
    startedAt: "07-10 19:00",
    submittedAt: "07-12 21:40",
    reviewCompletedAt: "07-13 22:10",
    discussionCompletedAt: "07-14 21:05",
    finalSubmittedAt: "07-15 20:30",
  },
  {
    id: "L2",
    name: "이서연",
    groupId: "G1",
    state: "final_submitted",
    startedAt: "07-10 20:15",
    submittedAt: "07-12 23:05",
    reviewCompletedAt: "07-13 21:40",
    discussionCompletedAt: "07-14 21:05",
    finalSubmittedAt: "07-15 22:50",
  },
  {
    id: "L3",
    name: "박지훈",
    groupId: "G1",
    state: "discussing",
    startedAt: "07-11 18:30",
    submittedAt: "07-12 20:12",
    reviewCompletedAt: "07-13 23:50",
  },
  {
    id: "L4",
    name: "최민준",
    groupId: "G2",
    state: "drafting",
    startedAt: "07-11 22:40",
    // submittedAt 없음 — 미제출
  },
  {
    id: "L5",
    name: "정하늘",
    groupId: "G2",
    state: "review_done",
    late: true,
    startedAt: "07-12 09:00",
    submittedAt: "07-13 02:10",
    reviewCompletedAt: "07-14 08:40",
  },
  {
    id: "L6",
    name: "예비 학습자(대체)",
    groupId: "POOL",
    state: "draft_submitted",
    substitute: true,
    submittedAt: "07-12 12:00",
  },
];

export const groups: Group[] = [
  { id: "G1", name: "1조", memberIds: ["L1", "L2", "L3"], status: "normal" },
  { id: "G2", name: "2조", memberIds: ["L4", "L5"], status: "short" },
];

/* ============================================================
   초안 V1 5건(미제출자 제외 4건 + 대체 글 1건) + V2 2건
   ============================================================ */
export const draftPosts: DraftPost[] = [
  {
    id: "draft-v1-L1",
    learnerId: "L1",
    version: 1,
    claim: "암기 중심 학습은 개념 이해를 방해한다.",
    evidence1: "영상 속 인지부하 연구에 따르면 단순 반복 암기는 작업기억을 소진시켜 이해로 이어지지 못한다.",
    evidence2: "실제 시험 직후 재현율이 급감하는 현상은 암기가 장기 이해로 전이되지 않음을 보여준다.",
    unclearPoint: "암기 자체가 나쁜 것인지, 암기 '위주'의 학습 설계가 문제인지 영상에서 명확히 구분하지 않는다.",
    counterView: "해부학·용어처럼 암기가 선행되어야 이해가 가능한 과목도 있다.",
    question: "암기와 이해를 순차적으로 배치하면 문제가 해결될까, 아니면 순서 자체가 문제일까?",
    quotes: [
      {
        time: "08:32",
        videoSummary: "암기만으로 이해가 완성되지는 않는다는 주장",
        myJudgement: "기초 지식 암기의 필요성까지 부정하는지는 불명확하다.",
        linkedTo: "evidence1",
      },
      {
        time: "15:04",
        videoSummary: "시험 직후 망각 곡선이 가파르게 꺾이는 실험 데이터 제시",
        myJudgement: "이 데이터는 암기 학습 자체보다 '평가 방식'의 문제일 수도 있다.",
      },
    ],
    submittedAt: "07-12 21:40",
  },
  {
    id: "draft-v1-L2",
    learnerId: "L2",
    version: 1,
    claim: "암기는 필요하지만 적용 활동이 함께 있어야 이해로 이어진다.",
    evidence1: "영상에서 소개된 인출 연습(retrieval practice) 사례는 암기와 이해가 대립 관계가 아님을 보여준다.",
    evidence2: "적용 문제를 푼 집단이 단순 재독 집단보다 장기 기억 유지율이 높았다는 인용 연구가 근거로 제시된다.",
    unclearPoint: "적용 활동의 '양'이 어느 정도여야 충분한지는 영상에서 다루지 않는다.",
    counterView: "적용 활동을 설계할 시간이 부족한 과목에서는 현실적으로 암기 중심 수업이 불가피할 수 있다.",
    question: "적용 활동 없이도 인출 연습만으로 같은 효과를 낼 수 있을까?",
    quotes: [
      {
        time: "11:47",
        videoSummary: "인출 연습이 재독보다 장기 기억에 효과적이라는 비교 실험",
        myJudgement: "인출 연습도 넓게 보면 암기 활동의 일종이라, 암기 vs 이해 이분법 자체가 어색해 보인다.",
        linkedTo: "evidence1",
      },
    ],
    submittedAt: "07-12 23:05",
  },
  {
    id: "draft-v1-L3",
    learnerId: "L3",
    version: 1,
    claim: "암기의 의미는 과목 특성에 따라 달라 일반화된 결론을 내리기 어렵다.",
    evidence1: "영상이 예로 든 역사·개념 과목과 달리, 언어·해부학처럼 암기가 곧 도구가 되는 과목이 존재한다.",
    evidence2: "동일 학습자도 과목에 따라 암기 전략의 효과 체감이 다르다는 언급이 영상 후반부에 나온다.",
    unclearPoint: "영상이 어떤 과목군을 기준으로 '암기 중심'을 정의하는지가 초반에 제시되지 않는다.",
    counterView: "과목별로 다르다는 결론은 안전하지만, 실제 수업 설계에는 구체적 기준을 제시하지 못한다는 한계가 있다.",
    question: "과목 특성을 어떻게 분류해야 암기·이해 비중을 설계에 반영할 수 있을까?",
    quotes: [
      {
        time: "19:20",
        videoSummary: "언어 학습에서 어휘 암기가 선행되어야 독해가 가능하다는 사례",
        myJudgement: "이 사례는 오히려 영상의 중심 주장과 긴장 관계에 있다고 본다.",
        linkedTo: "evidence1",
      },
    ],
    submittedAt: "07-12 20:12",
  },
  {
    id: "draft-v1-L5",
    learnerId: "L5",
    version: 1,
    claim: "암기 중심 수업의 문제는 암기량이 아니라 피드백 없는 반복에 있다.",
    evidence1: "영상에서 피드백이 동반된 반복 학습 집단의 이해도가 유의미하게 높았다는 결과를 인용한다.",
    evidence2: "단순 반복 대비 즉각 피드백을 받은 집단의 오개념 교정 속도가 빨랐다는 사례가 이어진다.",
    unclearPoint: "'피드백'의 구체적 형태(교사 피드백 vs 자기 채점)가 결과에 미치는 차이는 다루지 않는다.",
    counterView: "대규모 강좌에서는 개별 피드백 제공 자체가 현실적으로 어렵다.",
    question: "피드백을 자동화한다면 암기 중심 학습의 문제가 상당 부분 해소될까?",
    quotes: [
      {
        time: "22:58",
        videoSummary: "즉각 피드백 유무에 따른 오개념 교정 속도 비교 실험",
        myJudgement: "이 실험이 암기 자체보다 '피드백 설계'의 중요성을 더 강하게 뒷받침한다고 본다.",
        linkedTo: "evidence1",
      },
    ],
    submittedAt: "07-13 02:10",
    late: true,
  },
  {
    id: "draft-v1-L6",
    learnerId: "L6",
    version: 1,
    claim: "암기와 이해는 대립 개념이 아니라 학습의 서로 다른 단계다.",
    evidence1: "영상 초반에 제시된 학습 단계 모델(습득→정교화→전이)에서 암기는 습득 단계에 해당한다.",
    evidence2: "정교화·전이 단계로 넘어가지 못한 학습만을 '암기 중심'이라 부르는 것이 더 정확하다는 언급이 있다.",
    unclearPoint: "단계 모델 자체가 모든 과목·학습자에게 동일하게 적용되는지는 검증되지 않는다.",
    counterView: "단계를 구분한다 해도 실제 수업에서 각 단계를 어떻게 설계할지는 별개의 문제로 남는다.",
    question: "습득 단계에 머무르는 학습과 정교화로 넘어가는 학습을 가르는 기준은 무엇일까?",
    quotes: [
      {
        time: "03:15",
        videoSummary: "습득·정교화·전이 3단계 학습 모델 소개",
        myJudgement: "이 모델을 기준으로 삼으면 앞선 주장들의 대립이 상당 부분 해소될 수 있다.",
        linkedTo: "evidence1",
      },
    ],
    submittedAt: "07-12 12:00",
  },
  // V2 — 토론 후 수정본. L1은 반론을 반영해 주장 범위를 좁혔다.
  {
    id: "draft-v2-L1",
    learnerId: "L1",
    version: 2,
    claim: "암기 '위주로만' 설계된 학습은 개념 이해를 방해하지만, 암기 자체가 이해의 적이라는 뜻은 아니다.",
    evidence1: "토론에서 박지훈이 제시한 해부학·언어 사례처럼, 암기가 선행되어야 하는 과목이 실제로 존재함을 인정한다.",
    evidence2: "다만 정하늘이 짚은 대로, 문제의 핵심은 암기량보다 '피드백 없는 반복 설계'에 있다는 점을 근거에 추가한다.",
    unclearPoint: "암기가 필요한 최소 범위를 과목별로 어떻게 정할지는 여전히 불명확하다.",
    counterView: "암기 필요 과목이라는 예외를 인정하면 원래 주장의 일반성이 약해진다는 지적을 받아들인다.",
    question: "암기가 선행 조건인 과목에서는 '피드백 있는 암기 반복'을 어떻게 설계할 수 있을까?",
    quotes: [
      {
        time: "08:32",
        videoSummary: "암기만으로 이해가 완성되지는 않는다는 주장",
        myJudgement: "이 주장은 유지하되, '암기 자체 부정'으로 읽히지 않도록 범위를 좁혔다.",
        linkedTo: "evidence1",
      },
    ],
    submittedAt: "07-15 20:30",
  },
  {
    id: "draft-v2-L2",
    learnerId: "L2",
    version: 2,
    claim: "암기는 필요하지만, 적용 활동과 피드백이 결합될 때만 이해로 이어진다.",
    evidence1: "토론에서 정하늘이 강조한 피드백 요인을 인출 연습 근거와 결합해 조건을 명확히 했다.",
    evidence2: "적용 문제를 푼 집단의 장기 기억 유지율 우위는 유지하되, 피드백이 없던 비교군은 효과가 작았다는 점을 추가했다.",
    unclearPoint: "피드백의 '즉각성'이 얼마나 중요한지는 여전히 확인되지 않았다.",
    counterView: "대규모 강좌에서 피드백 자원이 부족하다는 반론을 받아들여, 자동화 피드백 가능성을 후속 질문으로 남긴다.",
    question: "자동 채점 피드백만으로도 적용 활동의 효과를 재현할 수 있을까?",
    quotes: [
      {
        time: "11:47",
        videoSummary: "인출 연습이 재독보다 장기 기억에 효과적이라는 비교 실험",
        myJudgement: "토론 후에도 이 근거는 유효하다고 판단해 유지했다.",
        linkedTo: "evidence1",
      },
    ],
    submittedAt: "07-15 22:50",
  },
];

/* ============================================================
   동료평가 — 박지훈(L3)이 김도윤(L1)·이서연(L2)의 초안을 평가하는 시나리오
   1건 완료(L1) · 1건 작성 중(L2). 대체 할당 프리셋용으로 L6 대상 평가도 포함.
   ============================================================ */
export const peerReviews: PeerReview[] = [
  {
    id: "review-L3-on-L1",
    reviewerId: "L3",
    targetPostId: "draft-v1-L1",
    summary: "암기 위주 학습이 이해로 전이되지 않는다는 주장을, 인지부하와 망각곡선 두 근거로 뒷받침하고 있다.",
    strongestEvidence: "시험 직후 재현율이 급감한다는 두 번째 근거가 가장 설득력 있다.",
    weakLink: "암기 자체를 부정하는지, 암기 위주 설계를 부정하는지 근거와 주장 사이 경계가 흐릿하다.",
    missedCounterexample: "해부학·언어처럼 암기가 선행 조건인 과목을 고려하지 않았다.",
    questionForDiscussion: "암기가 필요한 과목에서는 이 주장을 어떻게 적용할 수 있을까?",
    done: true,
  },
  {
    id: "review-L3-on-L2",
    reviewerId: "L3",
    targetPostId: "draft-v1-L2",
    summary: "",
    strongestEvidence: "",
    weakLink: "",
    missedCounterexample: "",
    questionForDiscussion: "",
    done: false,
  },
  {
    id: "review-substitute-on-L6",
    reviewerId: "L4",
    targetPostId: "draft-v1-L6",
    summary: "암기와 이해를 단계로 구분해, 대립 구도 자체를 재정의하려는 시도다.",
    strongestEvidence: "습득-정교화-전이 3단계 모델을 근거로 든 부분이 가장 정리된 논리다.",
    weakLink: "단계 모델이 모든 과목에 동일하게 적용되는지에 대한 근거가 약하다.",
    missedCounterexample: "단계를 나눠도 실제 수업 설계 기준은 여전히 제시하지 못했다는 점을 짚지 않았다.",
    questionForDiscussion: "습득 단계와 정교화 단계를 실제 수업에서 구분하는 기준은 무엇일까?",
    done: true,
  },
];

/* ============================================================
   토론 — G1(1조) 스레드. 태그 6종 최소 1회 + 태그 없는 글 1건 + 답글 트리 1개.
   ============================================================ */
export const discussionPosts: DiscussionPost[] = [
  {
    id: "disc-1",
    groupId: "G1",
    authorId: "L3",
    tag: "question",
    body: "기초 지식 암기의 필요성까지 부정하는 주장인가요, 아니면 암기 '위주' 설계만 문제 삼는 건가요?",
    createdAt: "07-14 19:02",
  },
  {
    id: "disc-2",
    groupId: "G1",
    authorId: "L1",
    tag: "claim",
    body: "암기 자체를 부정하는 건 아니고, 암기'만'으로 끝나는 설계가 문제라는 뜻이었어요.",
    createdAt: "07-14 19:10",
    replyTo: "disc-1",
  },
  {
    id: "disc-3",
    groupId: "G1",
    authorId: "L3",
    tag: "counterexample",
    body: "그럼 해부학 용어나 외국어 어휘처럼 암기가 먼저 와야 하는 과목은 이 주장에서 예외인가요?",
    createdAt: "07-14 19:18",
    replyTo: "disc-2",
  },
  {
    id: "disc-4",
    groupId: "G1",
    authorId: "L2",
    tag: "evidence",
    body: "그 지점에서 제 초안의 인출 연습 근거가 도움이 될 것 같아요 — 암기를 인출 연습 형태로 하면 이해로 이어진다는 연구요.",
    createdAt: "07-14 19:31",
    replyTo: "disc-3",
  },
  {
    id: "disc-5",
    groupId: "G1",
    authorId: "L1",
    body: "인출 연습이라는 표현이 좋네요. 근거를 그대로 가져와도 될까요?",
    createdAt: "07-14 19:40",
    replyTo: "disc-4",
  },
  {
    id: "disc-6",
    groupId: "G1",
    authorId: "L3",
    tag: "evidence",
    body: "제가 평가하면서 남겼던 질문인데, 문제는 암기량이 아니라 피드백 없는 반복이라는 정하늘님 초안 관점도 참고할 만해요.",
    createdAt: "07-14 20:05",
  },
  {
    id: "disc-7",
    groupId: "G1",
    authorId: "L2",
    tag: "position_change",
    body: "동의합니다. 저는 '적용 활동'만 강조했는데, 피드백 유무를 조건으로 추가하는 쪽으로 입장을 좁힐게요.",
    createdAt: "07-14 20:20",
    replyTo: "disc-6",
  },
  {
    id: "disc-8",
    groupId: "G1",
    authorId: "L1",
    tag: "summary",
    body: "정리하면 — 암기 자체는 문제가 아니고, 예외 과목(암기 선행형)을 인정하며, 피드백 유무가 핵심 변수라는 데 합의한 것 같아요.",
    createdAt: "07-14 21:05",
  },
];

export const summaryBoards: SummaryBoard[] = [
  {
    groupId: "G1",
    agreed:
      "암기 자체는 문제가 아니며, 암기'만'으로 끝나는 설계가 문제다. 피드백 유무가 이해 전이의 핵심 변수다.",
    disagreed:
      "암기가 선행 조건인 과목(해부학·어휘)을 '예외'로 볼지, 원래 주장의 범위를 아예 좁혀야 할지는 합의하지 못했다.",
    evidenceToCheck:
      "피드백 유무에 따른 오개념 교정 속도 비교 실험이 대규모 강좌에도 적용 가능한지 추가로 확인이 필요하다.",
    issuesForFinal:
      "최종 글에서는 '암기 위주 설계'로 주장 범위를 명시하고, 암기 선행 과목에서의 적용 방안을 질문으로 남길 것.",
    lastEditedBy: "L1",
  },
];
