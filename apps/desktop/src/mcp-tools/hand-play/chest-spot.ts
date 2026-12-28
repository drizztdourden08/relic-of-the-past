/* @layer renderer-app @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { getRoomChests } from '@rotp/navigation';
import type { SimChest } from '@rotp/navigation';
import { CHEST_ATTR, FRONT_ROWS, NO_SPOT } from './screen-checks.constants';
import { floorSpot } from './floor-spot';
import { SCREEN_TILES } from './hand-play.constants';
import type { LiveScreen } from './hand-play.type';
import type { CheckSpot } from './screen-checks.type';

const chestOf = ({ gameId }: CheckRecord, { screen: { indoors, screenIndex } }: LiveScreen): SimChest | undefined => {
  if (!indoors || gameId.roomId !== screenIndex || gameId.chestIndex === undefined) return undefined;
  return getRoomChests(screenIndex).find(({ chestIndex }) => chestIndex === gameId.chestIndex);
};

const chestSpot = (check: CheckRecord, live: LiveScreen): CheckSpot => {
  const { screen: { origin }, ground, quarters: [home] } = live;
  const chest = chestOf(check, live);
  if (!chest?.posKnown) return NO_SPOT;
  const spot = floorSpot(origin, chest.tile);
  const { row, col } = spot.tile;
  const floor = spot.floor === 'upper' ? 0 : 1;
  const attr = home?.tiles?.floors.at(floor)?.[row * SCREEN_TILES + col];
  const isHidden = !chest.opened && attr !== CHEST_ATTR + chest.chestIndex;
  const fronts = FRONT_ROWS.map((below) => ({ row: row + below, col }));
  const isReached = fronts.some((front) => ground.routes.nodeAt(front.row, front.col, floor) !== null);
  return { ...spot, fronts, isHidden, reachable: isReached && !isHidden };
};

export { chestSpot };
