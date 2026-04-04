"use client";

import Link from "next/link";
import { startTransition, useDeferredValue, useMemo, useState, useSyncExternalStore } from "react";

import type { QuestionEntry } from "@/lib/hr-screening";

type ViewMode = "all" | "english" | "vietnamese" | "notes";

type QuestionsReviewProps = {
  questions: QuestionEntry[];
};

const STORAGE_KEY = "hr-screening-completed";
const EMPTY_COMPLETED_RAW = "[]";

function subscribeToCompleted(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_KEY, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_KEY, callback);
  };
}

function getCompletedSnapshot() {
  if (typeof window === "undefined") {
    return EMPTY_COMPLETED_RAW;
  }

  return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_COMPLETED_RAW;
}

export function QuestionsReview({ questions }: QuestionsReviewProps) {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("all");
  const [expandedSlug, setExpandedSlug] = useState<string>(questions[0]?.slug ?? "");
  const [menuOpen, setMenuOpen] = useState(false);
  const deferredQuery = useDeferredValue(query);
  const completedRaw = useSyncExternalStore(subscribeToCompleted, getCompletedSnapshot, () => EMPTY_COMPLETED_RAW);
  const completed = useMemo(() => {
    try {
      const parsed = JSON.parse(completedRaw);
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
    } catch {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(STORAGE_KEY);
      }

      return [];
    }
  }, [completedRaw]);

  const filteredQuestions = useMemo(() => {
    const normalized = deferredQuery.trim().toLowerCase();

    if (!normalized) {
      return questions;
    }

    return questions.filter((question) => {
      const haystack = [
        question.question,
        question.answerEn,
        question.answerVi,
        question.notes.map((note) => note.text).join(" "),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [deferredQuery, questions]);

  const completionRate = questions.length === 0 ? 0 : Math.round((completed.length / questions.length) * 100);

  function toggleCompleted(slug: string) {
    startTransition(() => {
      const next = completed.includes(slug)
        ? completed.filter((item) => item !== slug)
        : [...completed, slug];

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORAGE_KEY));
    });
  }

  const expandedQuestion = filteredQuestions.find((question) => question.slug === expandedSlug) ?? filteredQuestions[0] ?? null;

  return (
    <div className="shell with-sidebar">
      <aside className={menuOpen ? "sidebar open" : "sidebar"}>
        <div className={menuOpen ? "sidebar-panel sidebar-list-panel open" : "sidebar-panel sidebar-list-panel"}>
          <label className="search">
            <span>Search</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by question or answer"
            />
          </label>

          <nav className="sidebar-nav" aria-label="Question navigation">
            {filteredQuestions.map((question) => {
              const isActive = expandedSlug === question.slug;
              const isCompleted = completed.includes(question.slug);

              return (
                <button
                  key={question.slug}
                  type="button"
                  className={isActive ? "sidebar-link active" : "sidebar-link"}
                  onClick={() => {
                    setExpandedSlug(question.slug);
                    setMenuOpen(false);
                  }}
                >
                  <span className="sidebar-link-index">{question.id}</span>
                  <span className="sidebar-link-text">{question.question}</span>
                  {isCompleted ? <span className="sidebar-link-state">Done</span> : null}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      <main className="content-column">
        <section className="toolbar">
          <div className="toolbar-topbar">
            <button type="button" className="menu-toggle" onClick={() => setMenuOpen((current) => !current)}>
              {menuOpen ? "Close Questions" : "Questions"}
            </button>
            <div className="toolbar-stats">
              <span>{questions.length} total</span>
              <span>{completed.length} reviewed</span>
              <span>{completionRate}% progress</span>
            </div>
          </div>

          <div className="view-modes" aria-label="Answer view">
            {[
              ["all", "All"],
              ["english", "English"],
              ["vietnamese", "Vietnamese"],
              ["notes", "Notes"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                className={viewMode === value ? "active" : ""}
                onClick={() => setViewMode(value as ViewMode)}
              >
                {label}
              </button>
            ))}
          </div>
        </section>

        <section className="questions-list">
          {expandedQuestion ? (
            <article className="question-card expanded">
              <div className="question-header static">
                <div>
                  <p className="question-order">Question {expandedQuestion.id}</p>
                  <h2>{expandedQuestion.question}</h2>
                </div>
                <span className={completed.includes(expandedQuestion.slug) ? "status done" : "status"}>
                  {completed.includes(expandedQuestion.slug) ? "Done" : "Open"}
                </span>
              </div>

              <div className="question-body">
                {(viewMode === "all" || viewMode === "english") && (
                  <section>
                    <p className="section-label">English answer</p>
                    <p>{expandedQuestion.answerEn}</p>
                  </section>
                )}

                {(viewMode === "all" || viewMode === "vietnamese") && (
                  <section>
                    <p className="section-label">Bản tiếng Việt</p>
                    <p>{expandedQuestion.answerVi}</p>
                  </section>
                )}

                {(viewMode === "all" || viewMode === "notes") && expandedQuestion.notes.length > 0 && (
                  <section>
                    <p className="section-label">Quick notes</p>
                    <ul className="notes-list">
                      {expandedQuestion.notes.map((note, index) => (
                        <li key={`${expandedQuestion.slug}-${index}`} style={{ marginLeft: `${note.level}rem` }}>
                          {note.text}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                <div className="card-actions">
                  <button type="button" className="secondary" onClick={() => toggleCompleted(expandedQuestion.slug)}>
                    {completed.includes(expandedQuestion.slug) ? "Mark as not reviewed" : "Mark as reviewed"}
                  </button>
                  <Link href={`/question/${expandedQuestion.slug}`}>Focus view</Link>
                </div>
              </div>
            </article>
          ) : (
            <div className="empty-state">
              <p>No matching questions.</p>
              <span>Try another keyword or clear the search.</span>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
