/* @layer renderer-components @kind logic */
import { foldLegacyVariables } from '@rotp/languages';
import type { LanguageSet } from '@rotp/languages';
import { getLanguageSet } from '@app/storage/languages-store';
import { pendingSets } from './pending-sets';
import { setJournal } from './set-journal';

const unsavedSetOf = (id: string, stored: LanguageSet | null): LanguageSet | null => {
  const held = pendingSets.get(id);
  if (held) return held;
  if (stored) pendingSets.startFrom(stored);
  const kept = setJournal.read(id, stored);
  if (kept) pendingSets.put(kept);
  return kept;
};

const editedSetOf = async (id: string): Promise<LanguageSet | null> => {
  try {
    const stored = await getLanguageSet(id);
    return stored ? unsavedSetOf(id, stored) ?? stored : null;
  } catch (err) {
    const unsaved = unsavedSetOf(id, null);
    if (unsaved) return unsaved;
    throw err;
  }
};

const loadWorkingSet = async (id: string, readOnly: boolean): Promise<LanguageSet | null> => {
  const set = await (readOnly ? getLanguageSet(id) : editedSetOf(id));
  return set ? foldLegacyVariables(set) : null;
};

export { loadWorkingSet };
