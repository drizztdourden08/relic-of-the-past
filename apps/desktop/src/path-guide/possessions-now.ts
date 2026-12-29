/* @layer renderer-lib @kind logic */
import type { CheckId } from '@rotp/game-data';
import { getEventStatus, possessionsOfSave } from '@rotp/navigation';
import { isSeedArmed } from '@rotp/randomizer';
import { getCompletedChecks, getCurrentInventory } from '@app/game/tracker';
import { LAMP } from './path-guide.constants';
import type { PathOrder } from './path-guide.type';

const doneNow = (): Set<CheckId> => {
  const done = new Set(getCompletedChecks());
  getEventStatus().forEach((isDone, id) => {
    if (isDone) done.add(id);
  });
  return done;
};

const possessionsNow = (save: Uint8Array, palace: number | null): PathOrder['has'] => {
  const items = new Set(getCurrentInventory());
  return { items, done: doneNow(), sees: items.has(LAMP), movesOrnament: isSeedArmed(), ...possessionsOfSave(save, palace) };
};

export { possessionsNow };
