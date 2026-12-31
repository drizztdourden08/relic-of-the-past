/* @layer renderer-app @kind logic */
import type { GameSettings } from '@rotp/features';
import { roomsInPlay } from '@rotp/mods';
import type { Profile } from '@app/profiles/types';
import { useModsStore } from '@app/stores/mods-store';
import { modsOffReason } from '../run/mods-off-reason';
import { wantedMods } from '../run/wanted-mods';
import type { GivenRooms } from './give-rooms.type';

const roomsOfProfile = (profile: Pick<Profile, 'mods' | 'modRooms' | 'race' | 'randomizer'>, settings: GameSettings): GivenRooms => {
  const { mods = [], modRooms: taken = {}, race, randomizer } = profile;
  if (race !== undefined) return { rooms: [], taken: {} };
  const { found, stops } = useModsStore.getState();
  const on = modsOffReason(profile, settings) === null ? wantedMods(found, mods, stops) : [];
  return { rooms: roomsInPlay({ mods: on, taken, isSeed: randomizer !== undefined }), taken };
};

export { roomsOfProfile };
