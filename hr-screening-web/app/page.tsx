import { QuestionsReview } from "@/components/questions-review";
import { getAllCollections } from "@/lib/hr-screening";

export default function HomePage() {
  const collections = getAllCollections();

  return <QuestionsReview collections={collections} />;
}
