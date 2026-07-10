import { redirect } from "next/navigation";

/* v4에서 question/edit은 quiz/edit과 함께 워크스페이스로 병합됐다(문서 §2.4). */

export default function QuestionEditRedirect() {
  redirect("/v4/workspace?tab=bank");
}
