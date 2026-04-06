"use client";

import { startTransition, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Menu, Square, Volume2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { QuestionCollection, QuestionCollectionId, QuestionEntry } from "@/lib/hr-screening";
import { cn } from "@/lib/utils";

type ViewMode = "all" | "english" | "vietnamese" | "notes";

type QuestionsReviewProps = {
  collections: QuestionCollection[];
};

const STORAGE_PREFIX = "reviewed";
const EMPTY_COMPLETED_RAW = "[]";

function subscribeToCompleted(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("reviewed-change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("reviewed-change", callback);
  };
}

function getCompletedSnapshot(collectionId: string) {
  if (typeof window === "undefined") {
    return EMPTY_COMPLETED_RAW;
  }

  return window.localStorage.getItem(`${STORAGE_PREFIX}:${collectionId}`) ?? EMPTY_COMPLETED_RAW;
}

function getSpeechText(question: QuestionEntry) {
  return question.answerEn;
}

export function QuestionsReview({ collections }: QuestionsReviewProps) {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("all");
  const [selectedCollectionId, setSelectedCollectionId] = useState<QuestionCollectionId>(collections[0]?.id ?? "hr-screening");
  const [selectedSlug, setSelectedSlug] = useState<string>(collections[0]?.questions[0]?.slug ?? "");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  const selectedCollection = useMemo(
    () => collections.find((collection) => collection.id === selectedCollectionId) ?? collections[0] ?? null,
    [collections, selectedCollectionId]
  );

  const completedRaw = useSyncExternalStore(
    subscribeToCompleted,
    () => getCompletedSnapshot(selectedCollection?.id ?? "hr-screening"),
    () => EMPTY_COMPLETED_RAW
  );

  const completed = useMemo(() => {
    try {
      const parsed = JSON.parse(completedRaw);
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
    } catch {
      if (typeof window !== "undefined" && selectedCollection) {
        window.localStorage.removeItem(`${STORAGE_PREFIX}:${selectedCollection.id}`);
      }

      return [];
    }
  }, [completedRaw, selectedCollection]);

  const filteredQuestions = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const questions = selectedCollection?.questions ?? [];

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
  }, [query, selectedCollection]);

  const selectedQuestion = filteredQuestions.find((question) => question.slug === selectedSlug) ?? filteredQuestions[0] ?? null;
  const selectedIndex = selectedQuestion ? filteredQuestions.findIndex((question) => question.slug === selectedQuestion.slug) : -1;
  const previousQuestion = selectedIndex > 0 ? filteredQuestions[selectedIndex - 1] : null;
  const nextQuestion =
    selectedIndex >= 0 && selectedIndex < filteredQuestions.length - 1 ? filteredQuestions[selectedIndex + 1] : null;
  const completionRate =
    selectedCollection?.questions.length ? Math.round((completed.length / selectedCollection.questions.length) * 100) : 0;
  const isSpeechSupported = typeof window !== "undefined" && "speechSynthesis" in window;
  const englishVoice =
    availableVoices.find((voice) => voice.lang.toLowerCase().startsWith("en-us")) ??
    availableVoices.find((voice) => voice.lang.toLowerCase().startsWith("en")) ??
    null;

  function setCompleted(next: string[]) {
    if (!selectedCollection) {
      return;
    }

    window.localStorage.setItem(`${STORAGE_PREFIX}:${selectedCollection.id}`, JSON.stringify(next));
    window.dispatchEvent(new Event("reviewed-change"));
  }

  function toggleCompleted(slug: string) {
    startTransition(() => {
      const next = completed.includes(slug)
        ? completed.filter((item) => item !== slug)
        : [...completed, slug];

      setCompleted(next);
    });
  }

  function selectQuestion(slug: string) {
    setSelectedSlug(slug);
    setMenuOpen(false);
  }

  function handleCollectionChange(collectionId: QuestionCollectionId) {
    const nextCollection = collections.find((collection) => collection.id === collectionId);

    setSelectedCollectionId(collectionId);
    setQuery("");
    setMenuOpen(false);
    setSelectedSlug(nextCollection?.questions[0]?.slug ?? "");
  }

  function handleSpeak() {
    if (!selectedQuestion || !isSpeechSupported) {
      setSpeechError("Speech is not supported in this browser.");
      return;
    }

    const text = getSpeechText(selectedQuestion).trim();

    if (!text) {
      setSpeechError("There is no English answer to read.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    utterance.volume = 1;
    utterance.pitch = 1;

    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onstart = () => {
      setSpeechError("");
      setIsSpeaking(true);
    };
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeechError("The browser could not play speech for this answer.");
    };

    setSpeechError("");
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
  }

  function handleStopSpeaking() {
    if (!isSpeechSupported) {
      return;
    }

    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }

  useEffect(() => {
    if (!selectedCollection) {
      return;
    }

    const existsInCollection = selectedCollection.questions.some((question) => question.slug === selectedSlug);

    if (!existsInCollection) {
      setSelectedSlug(selectedCollection.questions[0]?.slug ?? "");
    }
  }, [selectedCollection, selectedSlug]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }

    const loadVoices = () => {
      setAvailableVoices(window.speechSynthesis.getVoices());
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (isSpeaking) {
      handleStopSpeaking();
    }
    setSpeechError("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSlug, selectedCollectionId]);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-3 px-3 py-3 sm:px-4">
      <div className="sticky top-3 z-20 rounded-3xl border border-black/8 bg-white/85 p-2 shadow-[0_18px_40px_rgba(58,38,22,0.08)] backdrop-blur">
        <div className="flex items-center gap-2">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button variant="outline" size="icon-sm" className="shrink-0 rounded-full">
                  <Menu className="size-4" />
                  <span className="sr-only">Open questions</span>
                </Button>
              }
            />
            <SheetContent side="left" className="w-[88vw] max-w-sm">
              <SheetHeader className="border-b">
                <SheetTitle>Questions</SheetTitle>
              </SheetHeader>
              <div className="flex h-full min-h-0 flex-col gap-4 p-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Collection</p>
                  <Select value={selectedCollection?.id} onValueChange={(value) => handleCollectionChange(value as QuestionCollectionId)}>
                    <SelectTrigger className="h-10 rounded-xl bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {collections.map((collection) => (
                          <SelectItem key={collection.id} value={collection.id}>
                            {collection.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {selectedCollection ? (
                    <p className="text-xs leading-5 text-muted-foreground">{selectedCollection.description}</p>
                  ) : null}
                </div>

                <label className="flex flex-col gap-2">
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Search</span>
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Find a question"
                    className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none ring-0 transition focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
                  />
                </label>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{filteredQuestions.length} questions</span>
                  <span>{completionRate}% reviewed</span>
                </div>

                <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">
                  {filteredQuestions.map((question) => {
                    const active = selectedQuestion?.slug === question.slug;
                    const done = completed.includes(question.slug);

                    return (
                      <button
                        key={`${question.collection}-${question.slug}`}
                        type="button"
                        onClick={() => selectQuestion(question.slug)}
                        className={cn(
                          "flex items-start gap-3 rounded-2xl border px-3 py-3 text-left transition",
                          active ? "border-primary/25 bg-primary/6" : "border-border bg-background hover:bg-muted/60"
                        )}
                      >
                        <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs text-muted-foreground">
                          {question.id}
                        </span>
                        <span className="min-w-0 flex-1 text-sm leading-5">{question.question}</span>
                        {done ? <span className="text-[11px] text-emerald-700">Done</span> : null}
                      </button>
                    );
                  })}
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{selectedCollection?.label ?? "Questions"}</p>
            <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
              <span>{selectedCollection?.questions.length ?? 0} total</span>
              <span>{completed.length} reviewed</span>
              <span>{completionRate}% progress</span>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon-sm"
              className="rounded-full"
              disabled={!previousQuestion}
              onClick={() => previousQuestion && setSelectedSlug(previousQuestion.slug)}
            >
              <ChevronLeft className="size-4" />
              <span className="sr-only">Previous question</span>
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              className="rounded-full"
              disabled={!nextQuestion}
              onClick={() => nextQuestion && setSelectedSlug(nextQuestion.slug)}
            >
              <ChevronRight className="size-4" />
              <span className="sr-only">Next question</span>
            </Button>
          </div>
        </div>

        <div className="mt-2 grid gap-2 sm:grid-cols-[minmax(0,1fr)_11rem]">
          <div className="rounded-2xl border border-border/70 bg-background px-3 py-2 text-[11px] text-muted-foreground">
            {selectedQuestion ? (
              <span>
                Question {selectedQuestion.id} of {filteredQuestions.length}
              </span>
            ) : (
              <span>No matching question</span>
            )}
          </div>

          <Select value={viewMode} onValueChange={(value) => setViewMode(value as ViewMode)}>
            <SelectTrigger className="h-9 w-full rounded-xl bg-background">
              <SelectValue placeholder="Show answers" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">Show: All</SelectItem>
                <SelectItem value="english">Show: English</SelectItem>
                <SelectItem value="vietnamese">Show: Vietnamese</SelectItem>
                <SelectItem value="notes">Show: Notes</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedQuestion ? (
        <article className="rounded-[1.75rem] border border-black/8 bg-white/80 p-4 shadow-[0_18px_40px_rgba(58,38,22,0.08)] backdrop-blur sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {selectedQuestion.collectionLabel} • Question {selectedQuestion.id}
              </p>
              <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                {selectedQuestion.question}
              </h1>
            </div>

            <Button
              variant={completed.includes(selectedQuestion.slug) ? "secondary" : "outline"}
              size="sm"
              className="shrink-0"
              onClick={() => toggleCompleted(selectedQuestion.slug)}
            >
              {completed.includes(selectedQuestion.slug) ? "Reviewed" : "Mark"}
            </Button>
          </div>

          <div className="mt-5 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Playback</p>
              <Button
                variant="outline"
                size="sm"
                className="shrink-0"
                disabled={!selectedQuestion || !isSpeechSupported}
                onClick={isSpeaking ? handleStopSpeaking : handleSpeak}
              >
                {isSpeaking ? <Square className="size-4" /> : <Volume2 className="size-4" />}
                {isSpeaking ? "Stop English" : "Speak English"}
              </Button>
            </div>
            {!isSpeechSupported ? (
              <p className="text-sm text-amber-700">This browser does not support speech synthesis.</p>
            ) : speechError ? (
              <p className="text-sm text-destructive">{speechError}</p>
            ) : availableVoices.length === 0 ? (
              <p className="text-sm text-muted-foreground">Loading browser voices...</p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Voice: {englishVoice ? `${englishVoice.name} (${englishVoice.lang})` : "Default browser English voice"}
              </p>
            )}

            {(viewMode === "all" || viewMode === "english") && selectedQuestion.answerEn ? (
              <section className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">English Answer</p>
                <p className="text-base leading-8 text-foreground/90">{selectedQuestion.answerEn}</p>
              </section>
            ) : null}

            {(viewMode === "all" || viewMode === "vietnamese") && selectedQuestion.answerVi ? (
              <section className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Bản Tiếng Việt</p>
                <p className="text-base leading-8 text-foreground/90">{selectedQuestion.answerVi}</p>
              </section>
            ) : null}

            {(viewMode === "all" || viewMode === "notes") && selectedQuestion.notes.length > 0 ? (
              <section className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Quick Notes</p>
                <ul className="space-y-2 pl-5 text-base leading-7 text-foreground/85">
                  {selectedQuestion.notes.map((note, index) => (
                    <li key={`${selectedQuestion.collection}-${selectedQuestion.slug}-${index}`} style={{ marginLeft: `${note.level}rem` }}>
                      {note.text}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href={`/question/${selectedQuestion.collection}/${selectedQuestion.slug}`}
              className="inline-flex h-7 items-center justify-center rounded-[min(var(--radius-md),12px)] border border-input bg-background px-2.5 text-[0.8rem] transition-colors hover:bg-muted"
            >
              Focus View
            </Link>
            <Button
              variant="ghost"
              size="sm"
              disabled={!previousQuestion}
              onClick={() => previousQuestion && setSelectedSlug(previousQuestion.slug)}
            >
              Previous
            </Button>
            <Button
              variant="ghost"
              size="sm"
              disabled={!nextQuestion}
              onClick={() => nextQuestion && setSelectedSlug(nextQuestion.slug)}
            >
              Next
            </Button>
          </div>
        </article>
      ) : (
        <div className="rounded-[1.75rem] border border-dashed border-border bg-white/70 p-6 text-center text-sm text-muted-foreground">
          No matching questions. Adjust the search and try again.
        </div>
      )}
    </div>
  );
}
