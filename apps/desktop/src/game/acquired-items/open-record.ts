/* @layer bridge-wasm @kind logic */
import { log } from '../../log-bus';
import { loadAcquired } from '../../storage/profile-data-store';
import { acquiredState } from './acquired-state';
import { readAcquired } from './read-acquired';

const openRecord = async (profileId: string): Promise<void> => {
  if (acquiredState.opened) return;
  acquiredState.opened = true;
  try {
    const saved = await loadAcquired(profileId);
    if (acquiredState.profileId === profileId) acquiredState.record = readAcquired(saved);
  } catch {
    log.error('[Items] The order of the items was not read');
  }
};

export { openRecord };
