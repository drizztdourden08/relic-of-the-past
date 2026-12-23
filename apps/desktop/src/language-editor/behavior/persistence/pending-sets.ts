/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';
import { setJournal } from './set-journal';

const waiting = new Map<string, LanguageSet>();

const get = (id: string): LanguageSet | null => waiting.get(id) ?? null;

const put = (set: LanguageSet): void => { waiting.set(set.id, set); };

const settle = (snapshot: LanguageSet): void => {
  if (waiting.get(snapshot.id) !== snapshot) return;
  waiting.delete(snapshot.id);
  setJournal.remove(snapshot.id);
};

const discard = (id: string): void => {
  waiting.delete(id);
  setJournal.remove(id);
};

const keepAll = (): void => { waiting.forEach(setJournal.write); };

const ids = (): string[] => [...waiting.keys()];

const pendingSets = { ids, get, put, settle, discard, keepAll };

export { pendingSets };
