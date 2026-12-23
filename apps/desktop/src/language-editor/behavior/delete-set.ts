/* @layer renderer-components @kind logic */
import { deleteLanguage } from '@app/storage/languages-store';
import { discardLineWork } from './line-work';
import { pendingSets } from './persistence/pending-sets';
import { queueSetJob } from './persistence/queue-set-job';

const deleteSet = (setId: string): Promise<void> => queueSetJob(async () => {
  await deleteLanguage(setId);
  pendingSets.discard(setId);
  discardLineWork(setId);
});

export { deleteSet };
