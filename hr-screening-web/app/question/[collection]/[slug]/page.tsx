import Link from "next/link";
import { notFound } from "next/navigation";

import { getAllCollections, getQuestionBySlug } from "@/lib/hr-screening";

type QuestionPageProps = {
  params: Promise<{
    collection: string;
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllCollections().flatMap((collection) =>
    collection.questions.map((question) => ({
      collection: collection.id,
      slug: question.slug,
    }))
  );
}

export default async function QuestionPage({ params }: QuestionPageProps) {
  const { collection, slug } = await params;
  const question = getQuestionBySlug(collection, slug);

  if (!question) {
    notFound();
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-4 px-4 py-5 sm:px-5">
      <Link
        href="/"
        className="inline-flex h-9 w-fit items-center rounded-full border border-border bg-white px-4 text-sm text-foreground transition hover:bg-muted"
      >
        Back to all questions
      </Link>

      <article className="rounded-[1.75rem] border border-black/8 bg-white/85 p-5 shadow-[0_18px_40px_rgba(58,38,22,0.08)] backdrop-blur">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          {question.collectionLabel} • Question {question.id}
        </p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight">{question.question}</h1>

        {question.answerEn ? (
          <section className="mt-6 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">English Answer</p>
            <p className="text-base leading-8 text-foreground/90">{question.answerEn}</p>
          </section>
        ) : null}

        {question.answerVi ? (
          <section className="mt-6 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Bản Tiếng Việt</p>
            <p className="text-base leading-8 text-foreground/90">{question.answerVi}</p>
          </section>
        ) : null}

        {question.notes.length > 0 ? (
          <section className="mt-6 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Quick Notes</p>
            <ul className="space-y-2 pl-5 text-base leading-7 text-foreground/85">
              {question.notes.map((note, index) => (
                <li key={`${question.collection}-${question.slug}-${index}`} style={{ marginLeft: `${note.level}rem` }}>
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
