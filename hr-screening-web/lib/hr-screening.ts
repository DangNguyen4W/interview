import fs from "node:fs";
import path from "node:path";

export type NoteItem = {
  level: number;
  text: string;
};

export type QuestionEntry = {
  id: number;
  slug: string;
  fileName: string;
  question: string;
  answerEn: string;
  answerVi: string;
  notes: NoteItem[];
};

const QUESTIONS_DIR = path.join(process.cwd(), "..", "hr-screening");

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

function parseQuestionFile(fileName: string): QuestionEntry {
  const fullPath = path.join(QUESTIONS_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const sections = readSections(raw);
  const idMatch = fileName.match(/^(\d+)-/);
  const id = Number(idMatch?.[1] ?? 0);

  return {
    id,
    slug: fileName.replace(/\.md$/, ""),
    fileName,
    question: sections["Question"] ?? "",
    answerEn: sections["Best Answer"] ?? "",
    answerVi: sections["Bản Tiếng Việt"] ?? "",
    notes: parseNoteItems(sections["Note Ý Chính"] ?? ""),
  };
}

export function getAllQuestions(): QuestionEntry[] {
  return fs
    .readdirSync(QUESTIONS_DIR)
    .filter((fileName) => /^\d+.*\.md$/.test(fileName))
    .sort((left, right) => left.localeCompare(right, undefined, { numeric: true }))
    .map(parseQuestionFile);
}

export function getQuestionBySlug(slug: string): QuestionEntry | null {
  const fileName = `${slug}.md`;
  const fullPath = path.join(QUESTIONS_DIR, fileName);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  return parseQuestionFile(fileName);
}
