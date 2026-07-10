import WorkspaceApp from "@/components/v4/workspace/WorkspaceApp";
import "@/styles/v4/workspace.css";

export const metadata = { title: "문항 워크스페이스 | tubeLearn 4B v4 시안" };

/* ② 문항 워크스페이스 — quiz/edit과 question/edit을 분할 뷰 하나로
   병합한 화면(문서 §2.4). (chrome) 그룹 밖이라 학습자용 크롬이 없고,
   자체 슬림 툴바를 쓴다. */

export default async function WorkspacePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab } = await searchParams;
  return <WorkspaceApp initialTab={tab === "bank" ? "bank" : "quiz"} />;
}
