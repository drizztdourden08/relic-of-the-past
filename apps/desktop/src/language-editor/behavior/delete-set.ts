/* @layer renderer-components @kind logic */
import { deleteLanguage } from '@app/storage/languages-store';
import { discardLineWork } from './line-work';
import { keptNameDrafts } from './names/kept-name-drafts';
import { NO_DRAFTS } from './names/name-drafts.constants';
import { pendingSets } from './persistence/pending-sets';
import { queueSetJob } from './persistence/queue-set-job';

const deleteSet = (setId: string): Promise<void> => queueSetJob(async () => {
  await deleteLanguage(setId);
  pendingSets.discard(setId);
  discardLineWork(setId);
  keptNameDrafts.write(setId, NO_DRAFTS);
});

export { deleteSet };
