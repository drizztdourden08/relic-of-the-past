/* @layer renderer-components @kind logic */
import { pendingSets } from './pending-sets';
import { queueSetJob } from './queue-set-job';
import { saveFailureOf } from './save-failure-of';

const saveOnce = async (id: string): Promise<string | null> => {
  const snapshot = pendingSets.get(id);
  if (snapshot === null) return null;
  const failure = await saveFailureOf(snapshot);
  if (failure === null) pendingSets.settle(snapshot);
  else pendingSets.keep(id);
  return failure;
};

const savePendingSet = (id: string): Promise<string | null> => queueSetJob(() => saveOnce(id));

export { savePendingSet };
