import { redirect } from "next/navigation";
import { learnQueue } from "@/data/v4";

/* v4에서 quiz/view는 몰입 학습 플로우의 Quiz 스테이지로 흡수됐다(문서 §1). */

export default function QuizViewRedirect() {
  const quizIndex = learnQueue.findIndex((a) => a.id === "quiz");
  redirect(`/v4/learn?at=${quizIndex}`);
}
