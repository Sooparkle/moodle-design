import DetailShell from "@/components/shell/DetailShell";
import InfoBoard from "@/components/lecture/InfoBoard";
import ResumeBanner from "@/components/v4/lobby/ResumeBanner";
import LobbyActivityList from "@/components/v4/lobby/LobbyActivityList";
import { currentSession, totalDuration, learnQueue } from "@/data/v4";
import "@/styles/pages/course-view.css";
import "@/styles/v4/lobby.css";

export const metadata = { title: "차시 로비 | tubeLearn 4B v4 시안" };

/* ① 차시 로비 — 기존 course/view는 "학습이 일어나는 화면"에서
   "몰입 셸로 들어가는 로비"로 역할이 바뀐다(문서 §1.2).
   실제 학습(콘텐츠·퀴즈)은 /v4/learn 몰입 셸에서 일어난다. */

export default function CourseViewLobbyV4() {
  return (
    <div className="page-course-view v4-lobby">
      <DetailShell>
        <ResumeBanner />

        <InfoBoard className="course-board">
          <div className="v4-lobby-head">
            <h2 className="session-title">{currentSession.title}</h2>
            <p className="v4-lobby-meta">
              활동 {learnQueue.length}개 · 총 {totalDuration}분
            </p>
          </div>

          <LobbyActivityList />

          <p className="v4-lobby-note">
            몰입 모드에서는 활동이 순서대로 자동 진행됩니다. 복습하려면 위
            목록에서 원하는 활동을 직접 선택해 진입하세요.
          </p>
        </InfoBoard>
      </DetailShell>
    </div>
  );
}
