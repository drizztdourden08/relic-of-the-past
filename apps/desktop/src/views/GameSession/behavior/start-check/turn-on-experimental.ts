/* @layer renderer-appshell @kind logic */
import type { SettingsStore } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { updateConfig } from '@app/storage/profile-store';
import { EXPERIMENTAL_ON } from './start-check.constants';

const turnOnExperimental = async (store: SettingsStore<AppSettings>, id: string): Promise<void> => {
  const { hydrated, profileId, patch } = store.getState();
  if (!hydrated || profileId !== id) {
    await updateConfig(id, (current) => ({ ...current, ...EXPERIMENTAL_ON }));
    return;
  }
  patch(EXPERIMENTAL_ON);
  await store.flush();
};

export { turnOnExperimental };
