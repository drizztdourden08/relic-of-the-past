/* @layer renderer-app @kind logic */
import { roomsInPlay } from '@rotp/mods';
import type { Profile } from '@app/profiles/types';
import { useModsStore } from '@app/stores/mods-store';
import { modsOffReason } from '../run/mods-off-reason';
import type { ModsSettings } from '../run/mods-off-reason.type';
import { wantedMods } from '../run/wanted-mods';
import type { GivenRooms } from './give-rooms.type';

const roomsOfProfile = (profile: Pick<Profile, 'mods' | 'modRooms' | 'race' | 'randomizer'>, settings: ModsSettings): GivenRooms => {
  const { mods = [], modRooms: taken = {}, race, randomizer } = profile;
  if (race !== undefined) return { rooms: [], taken: {} };
  const { found, about, stops, crashed } = useModsStore.getState();
  const on = modsOffReason(profile, settings, crashed !== null) === null ? wantedMods({ found, about, stops }, mods) : [];
  return { rooms: roomsInPlay({ mods: on, taken, isSeed: randomizer !== undefined }), taken };
};

export { roomsOfProfile };
