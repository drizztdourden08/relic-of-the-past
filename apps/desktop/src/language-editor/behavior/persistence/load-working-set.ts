/* @layer renderer-components @kind logic */
import { foldLegacyVariables } from '@rotp/languages';
import type { LanguageSet } from '@rotp/languages';
import { getLanguageSet } from '@app/storage/languages-store';
import { pendingSets } from './pending-sets';
import { setJournal } from './set-journal';

const unsavedSetOf = (id: string): LanguageSet | null => {
  const held = pendingSets.get(id);
  if (held) return held;
  const kept = setJournal.read(id);
  if (kept) pendingSets.put(kept);
  return kept;
};

const storedSetOf = async (id: string, unsaved: LanguageSet | null): Promise<LanguageSet | null> => {
  try {
    return await getLanguageSet(id);
  } catch (err) {
    if (unsaved) return unsaved;
    throw err;
  }
};

const loadWorkingSet = async (id: string, readOnly: boolean): Promise<LanguageSet | null> => {
  const unsaved = readOnly ? null : unsavedSetOf(id);
  const stored = await storedSetOf(id, unsaved);
  return stored ? foldLegacyVariables(unsaved ?? stored) : null;
};

export { loadWorkingSet };
