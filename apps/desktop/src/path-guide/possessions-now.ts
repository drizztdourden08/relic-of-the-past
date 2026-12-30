/* @layer renderer-lib @kind logic */
import type { CheckId } from '@rotp/game-data';
import { getEventStatus, possessionsOfSave } from '@rotp/navigation';
import { isSeedArmed, seesInDark, tricksThatWork } from '@rotp/randomizer';
import { getSessionState } from '@app/game/randomizer-client/session-store/get-session-state';
import { getCompletedChecks, getCurrentInventory } from '@app/game/tracker';
import { activeTricks } from '@app/randomizer/options/active-tricks';
import { STAGE_AFTER_RESCUE } from './path-guide.constants';
import type { PathOrder } from './path-guide.type';
import type { PathHouse } from './read-stand.type';

const doneNow = (): Set<CheckId> => {
  const done = new Set(getCompletedChecks());
  getEventStatus().forEach((isDone, id) => {
    if (isDone) done.add(id);
  });
  return done;
};

const possessionsNow = (save: Uint8Array, { palace, ...now }: PathHouse): PathOrder['has'] => {
  const items = new Set(getCurrentInventory());
  const isSeed = isSeedArmed();
  const seed = isSeed ? getSessionState().placement : null;
  const saved = possessionsOfSave(save, palace);
  return {
    items,
    done: doneNow(),
    sees: seesInDark(items, seed?.stats.darkRooms),
    movesOrnament: isSeed && (saved.stage >= STAGE_AFTER_RESCUE || saved.hasFollower),
    oneLockPerDoor: isSeed,
    tricks: new Set(isSeed ? tricksThatWork(activeTricks(), seed ?? {}) : []),
    ...now,
    ...saved,
  };
};

export { possessionsNow };
