/* @layer renderer-app @kind logic */
import { nav, useProfilesStore } from '@drizztdourden08/brock-react';
import { log } from '@app/log-bus';
import { findStartupProfile, PROFILES_PICKER_ROUTE } from '@app/startup-options';

const selectStartupProfile = async (ref: string): Promise<void> => {
  const store = useProfilesStore.getState();
  const profiles = await store.refresh();
  const found = findStartupProfile(profiles, ref);
  if (found === null) {
    log.app(`Startup profile "${ref}" not found, keeping the usual one`, 'warn');
    return;
  }
  if (store.active?.id !== found.id) await store.select(found);
  if (nav.active() === PROFILES_PICKER_ROUTE) nav.close();
};

export { selectStartupProfile };
