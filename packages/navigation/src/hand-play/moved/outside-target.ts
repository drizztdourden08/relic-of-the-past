/* @layer bridge-wasm @kind logic */
import { collectCrossings } from '../../crossings';
import { overworldTarget } from '../../crossings/resolve-target';
import { handTarget } from '../exits/hand-target';
import type { HandExitTarget } from '../hand-play.type';
import { doorExitId } from './door-exit-id';
import type { DoorPlace } from './moved-exit.type';

// The room that belongs to the door in the original leads out before that door, and names its quarter of a large area.
const outsideTarget = (door: DoorPlace): HandExitTarget => {
  const { entrances } = collectCrossings({ isIndoors: true, roomIndex: door.room, owScreenIndex: 0, items: [] });
  const own = entrances.find(({ id }) => id === doorExitId(door));
  return handTarget((own ?? overworldTarget(door.area)).target);
};

export { outsideTarget };
