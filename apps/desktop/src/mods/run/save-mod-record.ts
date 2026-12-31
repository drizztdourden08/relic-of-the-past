/* @layer renderer-app @kind logic */
import { modRecords } from '@app/storage/mod-records';
import { runningMods } from './running-mods';

let last: Promise<void> = Promise.resolve();

const saveModRecord = (modId: string): Promise<void> => {
  const running = runningMods.get(modId);
  if (running === undefined) return last;
  const { profileId, record, version } = running;
  last = last.catch(() => undefined).then(() => modRecords.save(profileId, modId, { ...record, version }));
  return last;
};

export { saveModRecord };
