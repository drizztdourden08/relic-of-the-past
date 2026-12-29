/* @layer shared-game @kind logic */
import { startSpotsOf } from './start-spots-of';
import type { World } from '../world.type';

const placeStartGear = ({ options: { startGear }, placedItems }: World): void => {
  if (startGear === undefined) return;
  startSpotsOf(startGear).forEach((spot, index) => {
    const item = startGear.items[index];
    if (item !== undefined) placedItems.set(spot, item);
  });
};

export { placeStartGear };
