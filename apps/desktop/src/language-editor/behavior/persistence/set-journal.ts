/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';
import { SET_JOURNAL_PREFIX } from './set-journal.constants';

const isLanguageSet = (value: unknown, id: string): value is LanguageSet =>
  typeof value === 'object' && value !== null
  && 'id' in value && value.id === id
  && 'dialogue' in value && Array.isArray(value.dialogue);

const read = (id: string): LanguageSet | null => {
  try {
    const raw = localStorage.getItem(`${SET_JOURNAL_PREFIX}${id}`);
    const parsed: unknown = raw === null ? null : JSON.parse(raw);
    return isLanguageSet(parsed, id) ? parsed : null;
  } catch {
    return null;
  }
};

const write = (set: LanguageSet): void => {
  try {
    localStorage.setItem(`${SET_JOURNAL_PREFIX}${set.id}`, JSON.stringify(set));
  } catch {
    return;
  }
};

const remove = (id: string): void => {
  try {
    localStorage.removeItem(`${SET_JOURNAL_PREFIX}${id}`);
  } catch {
    return;
  }
};

const setJournal = { read, write, remove };

export { setJournal };
