/* @layer renderer-app @kind logic */
import type { Profile } from '@app/profiles/types';
import { log } from '@app/log-bus';
import { useModsStore } from '@app/stores/mods-store';
import { modsOffReason } from '../run/mods-off-reason';
import type { ModsSettings } from '../run/mods-off-reason.type';
import { readMods } from '../run/read-mods';
import { worldOfProfile } from './world-of-profile';
import { worldToGive } from './world-to-give';

const prepareWorld = async (profile: Profile, settings: ModsSettings): Promise<void> => {
  const waits = (profile.mods ?? []).length > 0 && modsOffReason(profile, settings) === null && !useModsStore.getState().read;
  if (waits) await readMods().catch((error: unknown) => { log.app(`The mods could not be read: ${String(error)}`, 'error'); });
  worldToGive.current = worldOfProfile(profile, settings);
};

export { prepareWorld };
