/* @layer renderer-app @kind logic */
import { devTeleport } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { ROOM_QUARTER_PX } from './shelves.constants';
import { shelfPosition } from './shelf-position';

const quarterOf = ({ x, y }: Point): string => `${Math.floor(x / ROOM_QUARTER_PX)},${Math.floor(y / ROOM_QUARTER_PX)}`;

const isShelfInView = (core: DevCore, check: CheckRecord): boolean => {
  const shelf = shelfPosition(core, check);
  return shelf !== null && quarterOf(shelf) === quarterOf(devTeleport.playState(core).world);
};

export { isShelfInView };
