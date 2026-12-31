/* @layer renderer-app @kind logic */
import { roomSocketFor } from '@app/home-link';
import { lobbyPlaceNow } from '@app/randomizer/rotp-randomizer/lobby-place-now';
import { probeSlotData } from './probe-slot-data';
import { roomAddressOf } from './room-address-of';
import type { RoomAnswer } from './room-seed.type';

type RoomSettings = Pick<NonNullable<Profile['randomizer']>, 'serverUrl' | 'slotName' | 'password'>;

/** Knocks at the room with the slot of the profile, and leaves again. */
const askRoom = async (randomizer: RoomSettings): Promise<RoomAnswer> => {
  const { serverUrl, slotName } = roomAddressOf(randomizer);
  const probe = await probeSlotData({
    url: serverUrl, slot: slotName, password: randomizer.password ?? null, createSocket: roomSocketFor(lobbyPlaceNow),
  });
  if (probe.ok) return { kind: 'welcome' };
  return probe.why === undefined ? { kind: 'silent' } : { kind: 'refused', why: probe.why };
};

export { askRoom };
