import fs from "node:fs";
import path from "node:path";

export type NoteItem = {
  level: number;
  text: string;
};

export type QuestionCollectionId = "hr-screening" | "fintech-crypto-domain";

export type QuestionEntry = {
  id: number;
  slug: string;
  fileName: string;
  question: string;
  answerEn: string;
  answerVi: string;
  notes: NoteItem[];
  collection: QuestionCollectionId;
  collectionLabel: string;
};

export type QuestionCollection = {
  id: QuestionCollectionId;
  label: string;
  description: string;
  questions: QuestionEntry[];
};

type CollectionConfig = {
  id: QuestionCollectionId;
  label: string;
  description: string;
  dirName: string;
};

const COLLECTIONS: CollectionConfig[] = [
  {
    id: "hr-screening",
    label: "HR Screening",
    description: "Bo cau hoi HR screening va behavioral.",
    dirName: "hr-screening",
  },
  {
    id: "fintech-crypto-domain",
    label: "Fintech/Crypto",
    description: "Bo cau hoi domain awareness cho frontend fintech/crypto.",
    dirName: "fintech-crypto-domain",
  },
];

function getQuestionsDir(dirName: string) {
  return path.join(process.cwd(), "..", dirName);
}

function readSections(content: string): Record<string, string> {
  const headingRegex = /^#\s+(.+)$/gm;
  const matches = [...content.matchAll(headingRegex)];
  const sections: Record<string, string> = {};

  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const title = match[1]?.trim();
    const start = (match.index ?? 0) + match[0].length;
    const end = index + 1 < matches.length ? matches[index + 1].index ?? content.length : content.length;

    if (!title) {
      continue;
    }

    sections[title] = content.slice(start, end).trim();
  }

  return sections;
}

function parseNoteItems(section = ""): NoteItem[] {
  return section
    .split("\n")
    .map((line) => {
      const match = line.match(/^(\s*)-\s+(.*)$/);

      if (!match) {
        return null;
      }

      return {
        level: Math.floor(match[1].length / 2),
        text: match[2].trim(),
      };
    })
    .filter((item): item is NoteItem => item !== null);
}

function normalizeSectionText(section = "") {
  const trimmed = section.trim();
  const fencedBlockMatch = trimmed.match(/^```[a-zA-Z0-9_-]*\n([\s\S]*?)\n```$/);

  if (fencedBlockMatch) {
    return fencedBlockMatch[1].trim();
  }

  return trimmed;
}

function pickSection(sections: Record<string, string>, candidates: string[]) {
  for (const key of candidates) {
    if (sections[key]) {
      return normalizeSectionText(sections[key]);
    }
  }

  return "";
}

function parseQuestionFile(config: CollectionConfig, fileName: string): QuestionEntry {
  const fullPath = path.join(getQuestionsDir(config.dirName), fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const sections = readSections(raw);
  const idMatch = fileName.match(/^(\d+)-/);
  const id = Number(idMatch?.[1] ?? 0);

  return {
    id,
    slug: fileName.replace(/\.md$/, ""),
    fileName,
    question: pickSection(sections, ["Question"]),
    answerEn: pickSection(sections, ["Best Answer", "English"]),
    answerVi: pickSection(sections, ["Bản Tiếng Việt", "Tiếng Việt"]),
    notes: parseNoteItems(pickSection(sections, ["Note Ý Chính"])),
    collection: config.id,
    collectionLabel: config.label,
  };
}

function parseCollection(config: CollectionConfig): QuestionCollection {
  const questionsDir = getQuestionsDir(config.dirName);
  const questions = fs
    .readdirSync(questionsDir)
    .filter((fileName) => /^\d+.*\.md$/.test(fileName))
    .sort((left, right) => left.localeCompare(right, undefined, { numeric: true }))
    .map((fileName) => parseQuestionFile(config, fileName));

  return {
    id: config.id,
    label: config.label,
    description: config.description,
    questions,
  };
}

export function getAllCollections(): QuestionCollection[] {
  return COLLECTIONS.map(parseCollection);
}

export function getCollectionById(collectionId: string): QuestionCollection | null {
  const config = COLLECTIONS.find((item) => item.id === collectionId);

  if (!config) {
    return null;
  }

  return parseCollection(config);
}

export function getAllQuestions(): QuestionEntry[] {
  return getAllCollections().flatMap((collection) => collection.questions);
}

export function getQuestionBySlug(collectionId: string, slug: string): QuestionEntry | null {
  const collection = getCollectionById(collectionId);

  if (!collection) {
    return null;
  }

  return collection.questions.find((question) => question.slug === slug) ?? null;
}
