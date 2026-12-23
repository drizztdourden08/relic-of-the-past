/* @layer renderer-components @kind logic */
import { pendingSets } from './pending-sets';
import { queueSetJob } from './queue-set-job';
import { saveFailureOf } from './save-failure-of';
import { setJournal } from './set-journal';

const saveOnce = async (id: string): Promise<string | null> => {
  const snapshot = pendingSets.get(id);
  if (snapshot === null) return null;
  const failure = await saveFailureOf(snapshot);
  if (failure === null) pendingSets.settle(snapshot);
  else setJournal.write(pendingSets.get(id) ?? snapshot);
  return failure;
};

const savePendingSet = (id: string): Promise<string | null> => queueSetJob(() => saveOnce(id));

export { savePendingSet };
