/* @layer renderer-app @kind logic */
import { isCapacityUpgradeItemName } from '@rotp/game-data';
import type { ReceivedItem } from '@drizztdourden08/brock-randomizer/archipelago';
import { getApReceivedIndex, getApTakenAhead } from '@rotp/randomizer';
import { takenAheadState } from './taken-ahead-state';

const isOwnPickup = ({ player, location }: ReceivedItem): boolean => player === takenAheadState.slot && location >= 0;

const readTakenAhead = (items: readonly ReceivedItem[]): void => {
  if (takenAheadState.read || !items.some(({ index }) => index === getApReceivedIndex())) return;
  takenAheadState.read = true;
  const upgrades = items
    .filter((item) => isCapacityUpgradeItemName(item.itemName) && !isOwnPickup(item))
    .map(({ index }) => index)
    .sort((left, right) => left - right);
  takenAheadState.positions = new Set(upgrades.slice(0, getApTakenAhead()));
};

export { readTakenAhead };
