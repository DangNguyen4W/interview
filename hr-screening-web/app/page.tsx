import { QuestionsReview } from "@/components/questions-review";
import { getAllQuestions } from "@/lib/hr-screening";

export default function HomePage() {
  const questions = getAllQuestions();

  return <QuestionsReview questions={questions} />;
}
//
