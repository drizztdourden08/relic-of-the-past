/* @layer renderer-components @kind logic */
import type { LanguageSet } from '@rotp/languages';
import { setJournal } from './set-journal';

const waiting = new Map<string, LanguageSet>();
const onDisk = new Map<string, LanguageSet>();

const ids = (): string[] => [...waiting.keys()];

const get = (id: string): LanguageSet | null => waiting.get(id) ?? null;

const put = (set: LanguageSet): void => { waiting.set(set.id, set); };

const startFrom = (stored: LanguageSet): void => { onDisk.set(stored.id, stored); };

const settle = (snapshot: LanguageSet): void => {
  onDisk.set(snapshot.id, snapshot);
  if (waiting.get(snapshot.id) !== snapshot) return;
  waiting.delete(snapshot.id);
  setJournal.remove(snapshot.id);
};

const discard = (id: string): void => {
  waiting.delete(id);
  onDisk.delete(id);
  setJournal.remove(id);
};

const keep = (id: string): void => {
  const set = waiting.get(id);
  if (set) setJournal.write(set, onDisk.get(id) ?? null);
};

const keepAll = (): void => { ids().forEach(keep); };

const pendingSets = { ids, get, put, startFrom, settle, discard, keep, keepAll };

export { pendingSets };
