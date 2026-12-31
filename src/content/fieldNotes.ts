import noteConfig from "../config/fieldNotes.json";
import { exampleFieldNotes } from "./fieldNotes.examples";

export const FIELD_NOTE_CATEGORIES = [
  "AI Engineering",
  "Cloud & Infrastructure",
  "System Design",
  "Builds",
  "Lessons Learned",
] as const;

export type FieldNoteCategory = (typeof FIELD_NOTE_CATEGORIES)[number];
export type FieldNoteSource = {
  label: string;
  url?: string;
  noteSlug?: string;
};
export type FieldNote = {
  slug: string;
  title: string;
  date: string;
  category: FieldNoteCategory;
  summary: string;
  minutes: number;
  body: string;
  sources: FieldNoteSource[];
};

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const validCategories = new Set<string>(FIELD_NOTE_CATEGORIES);

function isNote(value: unknown): value is FieldNote {
  if (!value || typeof value !== "object") return false;
  const note = value as Record<string, unknown>;
  if (
    typeof note.slug !== "string" || !slugPattern.test(note.slug) ||
    typeof note.title !== "string" || !note.title.trim() ||
    typeof note.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(note.date) ||
    typeof note.category !== "string" || !validCategories.has(note.category) ||
    typeof note.summary !== "string" || typeof note.body !== "string" ||
    typeof note.minutes !== "number" || !Number.isInteger(note.minutes) || note.minutes < 1 || note.minutes > 60 ||
    !Array.isArray(note.sources)
  ) return false;
  return note.sources.every((source) => {
    if (!source || typeof source !== "object") return false;
    const item = source as Record<string, unknown>;
    return typeof item.label === "string" && item.label.trim().length > 0 &&
      (item.url === undefined || typeof item.url === "string") &&
      (item.noteSlug === undefined || (typeof item.noteSlug === "string" && slugPattern.test(item.noteSlug)));
  });
}

const rawPublished: unknown[] = Array.isArray(noteConfig.notes) ? noteConfig.notes : [];
export const publishedFieldNotes = rawPublished.filter(isNote);
const useDemo = import.meta.env.DEV && import.meta.env.VITE_FIELD_NOTES_DEMO === "true";

export const fieldNotes = [...(useDemo ? exampleFieldNotes : publishedFieldNotes)].sort((a, b) =>
  b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
);
export const fieldNotesAreDemo = useDemo;

export function safeExternalUrl(value: string | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export function notePath(slug: string) {
  return `/notes/${slug}`;
}
