/* @layer renderer-appshell @kind logic */
import { loadLastAutoSave, loadStateRef } from '@app/game';
import type { StartupLoad } from '@app/startup-options';

const loadStartupState = (profileId: string, load: StartupLoad): Promise<boolean> => {
  if (load.kind === 'quick') return loadStateRef(load.slot);
  if (load.kind === 'named') return loadStateRef(load.name);
  if (load.kind === 'auto') return loadLastAutoSave(profileId);
  return Promise.resolve(true);
};

export { loadStartupState };
