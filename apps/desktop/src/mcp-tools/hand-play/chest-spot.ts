/* @layer renderer-app @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { getRoomChests } from '@rotp/navigation';
import type { HandScreen } from '@rotp/navigation';
import { floorSpot } from './floor-spot';
import { FRONT_ROWS, NO_SPOT } from './screen-checks.constants';
import type { CheckSpot } from './screen-checks.type';

const chestSpot = ({ gameId }: CheckRecord, { indoors, screenIndex, origin, reachable }: HandScreen): CheckSpot => {
  if (!indoors || gameId.roomId !== screenIndex || gameId.chestIndex === undefined) return NO_SPOT;
  const chest = getRoomChests(screenIndex).find(({ chestIndex }) => chestIndex === gameId.chestIndex);
  if (!chest?.posKnown) return NO_SPOT;
  const spot = floorSpot(origin, chest.tile);
  const isFrontReached = FRONT_ROWS.some((below) => (reachable[spot.tile.row + below]?.[spot.tile.col] ?? 0) > 0);
  return { ...spot, reachable: spot.floor === 'upper' ? isFrontReached : null };
};

export { chestSpot };
