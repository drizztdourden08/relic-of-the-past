/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';
import { keepText } from '../kept-text';
import { journalShapes } from './journal-shapes';
import { setChangesOf } from './set-changes-of';
import { SET_JOURNAL_PREFIX } from './set-journal.constants';
import { setWithChanges } from './set-with-changes';

const keyOf = (id: string): string => `${SET_JOURNAL_PREFIX}${id}`;

const ids = (): string[] => {
  try {
    return Object.keys(localStorage)
      .filter((key) => key.startsWith(SET_JOURNAL_PREFIX))
      .map((key) => key.slice(SET_JOURNAL_PREFIX.length));
  } catch {
    return [];
  }
};

const read = (id: string, stored: LanguageSet | null): LanguageSet | null => {
  try {
    const raw = localStorage.getItem(keyOf(id));
    const parsed: unknown = raw === null ? null : JSON.parse(raw);
    const set = stored !== null && journalShapes.isSetChanges(parsed, id) ? setWithChanges(stored, parsed) : parsed;
    return journalShapes.isWholeSet(set, id) ? set : null;
  } catch {
    return null;
  }
};

const write = (set: LanguageSet, stored: LanguageSet | null): void => {
  keepText(keyOf(set.id), JSON.stringify(stored === null ? set : setChangesOf(set, stored)));
};

const remove = (id: string): void => { keepText(keyOf(id), null); };

const setJournal = { ids, read, write, remove };

export { setJournal };
