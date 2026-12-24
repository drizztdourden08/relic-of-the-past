/* @layer renderer-components @kind logic */
import { errorMessage } from '@app/storage/error-message';
import { loadWorkingSet } from './load-working-set';
import { pendingSets } from './pending-sets';
import { savePendingSet } from './save-pending-set';
import { setJournal } from './set-journal';

const saveKept = async (id: string): Promise<string | null> => {
  try {
    return await loadWorkingSet(id, false) === null ? null : await savePendingSet(id);
  } catch (err) {
    return errorMessage(err);
  }
};

const saveKeptSets = async (): Promise<string | null> => {
  let failure: string | null = null;
  for (const id of new Set([...pendingSets.ids(), ...setJournal.ids()])) {
    failure = (await saveKept(id)) ?? failure;
  }
  return failure;
};

export { saveKeptSets };
