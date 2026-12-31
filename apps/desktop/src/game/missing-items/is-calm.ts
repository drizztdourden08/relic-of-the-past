/* @layer bridge-wasm @kind logic */
import { canReceive } from '@rotp/randomizer';
import { deliveryQueue } from '../delivery-queue';
import { activeRace } from '../race/active-race';
import { isFileInPlay } from '../randomizer-client/file-in-play';

const isCalm = (): boolean => {
  if (activeRace() !== undefined || !isFileInPlay() || !canReceive()) return false;
  const { pending, delivering } = deliveryQueue.getState();
  return pending.length === 0 && !delivering;
};

export { isCalm };
