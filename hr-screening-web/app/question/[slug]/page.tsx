import Link from "next/link";
import { notFound } from "next/navigation";

import { getAllQuestions, getQuestionBySlug } from "@/lib/hr-screening";

type QuestionPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllQuestions().map((question) => ({ slug: question.slug }));
}

export default async function QuestionPage({ params }: QuestionPageProps) {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);

  if (!question) {
    notFound();
  }

  return (
    <main className="detail-shell">
      <Link href="/" className="back-link">
        Back to all questions
      </Link>

      <article className="detail-card">
        <p className="question-order">Question {question.id}</p>
        <h1>{question.question}</h1>

        <section>
          <p className="section-label">English answer</p>
          <p>{question.answerEn}</p>
        </section>

        <section>
          <p className="section-label">Bản tiếng Việt</p>
          <p>{question.answerVi}</p>
        </section>

        {question.notes.length > 0 ? (
          <section>
            <p className="section-label">Quick notes</p>
            <ul className="notes-list">
              {question.notes.map((note, index) => (
                <li key={`${question.slug}-${index}`} style={{ marginLeft: `${note.level}rem` }}>
                  {note.text}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </main>
  );
}
