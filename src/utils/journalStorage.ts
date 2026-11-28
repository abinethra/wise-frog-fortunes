import type { CapsuleIconName, CapsuleItem, JournalCategory } from '../data/frogCapsules';

export interface SavedSticker extends CapsuleItem {
  category: JournalCategory;
  savedAt: number;
  completed: boolean;
}

const STORAGE_KEY = 'wisefrog_pond_collection_v1';

const VALID_CATEGORIES: ReadonlySet<string> = new Set([
  'fortunes',
  'quests',
  'compliments',
]);

function isValidSavedSticker(value: unknown): value is SavedSticker {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === 'string' &&
    record.id.length > 0 &&
    typeof record.category === 'string' &&
    VALID_CATEGORIES.has(record.category) &&
    typeof record.title === 'string' &&
    typeof record.text === 'string' &&
    typeof record.note === 'string' &&
    typeof record.icon === 'string' &&
    typeof record.savedAt === 'number' &&
    typeof record.completed === 'boolean'
  );
}

export function loadSavedStickers(): { items: SavedSticker[]; storageAvailable: boolean } {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { items: [], storageAvailable: false };
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { items: [], storageAvailable: true };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { items: [], storageAvailable: true };
    }
    // Deduplicate by id while validating each item
    const seenIds = new Set<string>();
    const validItems: SavedSticker[] = [];
    for (const entry of parsed) {
      if (isValidSavedSticker(entry) && !seenIds.has(entry.id)) {
        seenIds.add(entry.id);
        validItems.push(entry as SavedSticker & { icon: CapsuleIconName });
      }
    }
    return { items: validItems, storageAvailable: true };
  } catch {
    return { items: [], storageAvailable: false };
  }
}

export function persistSavedStickers(items: SavedSticker[]): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}
