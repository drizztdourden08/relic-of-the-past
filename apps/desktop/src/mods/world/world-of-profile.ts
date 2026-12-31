/* @layer renderer-app @kind logic */
import type { Profile } from '@app/profiles/types';
import { useModsStore } from '@app/stores/mods-store';
import { modsOffReason } from '../run/mods-off-reason';
import type { ModsSettings } from '../run/mods-off-reason.type';
import { wantedMods } from '../run/wanted-mods';
import type { ModWorld } from './mod-world.type';

const worldOfProfile = (profile: Pick<Profile, 'mods' | 'modRooms' | 'race' | 'randomizer'>, settings: ModsSettings): ModWorld => {
  const { mods = [], modRooms: taken = {}, race, randomizer } = profile;
  if (race !== undefined) return { mods: [], taken: {}, isSeed: false };
  const { found, about, stops, crashed } = useModsStore.getState();
  const on = modsOffReason(profile, settings, crashed !== null) === null ? wantedMods({ found, about, stops }, mods) : [];
  return { mods: on, taken, isSeed: randomizer !== undefined };
};

export { worldOfProfile };
