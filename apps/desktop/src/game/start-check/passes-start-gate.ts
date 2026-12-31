/* @layer renderer-lib @kind logic */
import { gateRandomizerBoot } from '@drizztdourden08/brock-randomizer/renderer';
import { DEFAULT_SLOT_NAME } from '@rotp/randomizer';
import type { GameSettings } from '@rotp/features';
import { waitsForRoom } from '@app/game/hosted-room';
import { mayPlayOnline } from '@app/game/race/may-play-online';
import { setOnlineAllowed } from '@app/game/randomizer-client';
import { gbaStartProblem } from '@app/game/seed-gba';
import { palaceStartProblem } from '@app/game/seed-palace';
import { onlineSlotName } from '@app/randomizer/rotp-randomizer/online-slot-name-slot';
import { tellNotStarted } from './tell-not-started';

const passesStartGate = async (profile: Profile, settings: GameSettings): Promise<boolean> => {
  const { id, race, randomizer } = profile;
  if (randomizer === undefined) return true;
  const problem = await palaceStartProblem(randomizer, settings) ?? await gbaStartProblem(randomizer, settings);
  if (problem !== null) {
    tellNotStarted(problem);
    return false;
  }
  setOnlineAllowed(mayPlayOnline(settings, race));
  onlineSlotName.current = randomizer.slotName ?? DEFAULT_SLOT_NAME;
  if (waitsForRoom(profile)) return true;
  const gate = await gateRandomizerBoot(id, randomizer);
  if (gate.ok) return true;
  tellNotStarted(gate.detail);
  return false;
};

export { passesStartGate };
