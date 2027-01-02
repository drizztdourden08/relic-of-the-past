/* @layer renderer-lib @kind logic */
import { gateRandomizerBoot } from '@drizztdourden08/brock-randomizer/renderer';
import { DEFAULT_SLOT_NAME } from '@rotp/randomizer';
import type { GameSettings } from '@rotp/features';
import { waitsForRoom } from '@app/game/hosted-room';
import { mayPlayOnline } from '@app/game/race/may-play-online';
import { gbaStartProblem } from '@app/game/seed-gba';
import { palaceStartProblem, tellPalaceLeftOut } from '@app/game/seed-palace';
import { clearPendingBoot, setOnlineAllowed } from '@app/game/randomizer-client';
import { playOnKeptSeed, roomStartProblem } from '@app/game/room-seed';
import { onlineSlotName } from '@app/randomizer/rotp-randomizer/online-slot-name-slot';
import { textOf } from '@app/shell/text-bridge';
import { useRoomReasonStore } from '@app/stores/room-reason-store';
import { tellNotStarted } from './tell-not-started';

const passesStartGate = async (profile: Profile, settings: GameSettings): Promise<boolean> => {
  const { id, race, randomizer } = profile;
  const problem = await palaceStartProblem(profile, settings) ?? await gbaStartProblem(randomizer, settings);
  if (problem !== null) {
    tellNotStarted(problem);
    return false;
  }
  await tellPalaceLeftOut(id, settings);
  if (randomizer === undefined) return true;
  setOnlineAllowed(mayPlayOnline(settings, race));
  onlineSlotName.current = randomizer.slotName ?? DEFAULT_SLOT_NAME;
  if (waitsForRoom(profile)) return true;
  const [gate, room] = await Promise.all([gateRandomizerBoot(id, randomizer), roomStartProblem(profile)]);
  const why = gate.ok ? room.why : gate.detail;
  useRoomReasonStore.getState().setReason(id, why === null ? null : textOf(why));
  playOnKeptSeed(why === null ? room.kept : null);
  if (why === null) return true;
  clearPendingBoot();
  tellNotStarted(why);
  return false;
};

export { passesStartGate };
