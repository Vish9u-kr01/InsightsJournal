
export type AmbienceType = 'forest' | 'ocean' | 'mountain';

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  ambience: AmbienceType;
  aiAnalysis?: {
    emotion: string;
    keywords: string[];
    summary: string;
  };
}

const STORAGE_KEY = 'veridia_journal_entries';

export function getJournalEntries(): JournalEntry[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function saveJournalEntry(entry: JournalEntry) {
  const entries = getJournalEntries();
  entries.unshift(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function deleteJournalEntry(id: string) {
  const entries = getJournalEntries();
  const filtered = entries.filter((e) => e.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
