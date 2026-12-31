/* @layer renderer-app @kind logic */
import type { Profile } from '@app/profiles/types';
import { log } from '@app/log-bus';
import { useModsStore } from '@app/stores/mods-store';
import { modsOffReason } from '../run/mods-off-reason';
import type { ModsSettings } from '../run/mods-off-reason.type';
import { readMods } from '../run/read-mods';
import { roomsOfProfile } from './rooms-of-profile';
import { roomsToGive } from './rooms-to-give';

const prepareRooms = async (profile: Profile, settings: ModsSettings): Promise<void> => {
  const waits = (profile.mods ?? []).length > 0 && modsOffReason(profile, settings) === null && !useModsStore.getState().read;
  if (waits) await readMods().catch((error: unknown) => { log.app(`The mods could not be read: ${String(error)}`, 'error'); });
  roomsToGive.current = roomsOfProfile(profile, settings);
};

export { prepareRooms };
