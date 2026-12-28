/* @layer bridge-wasm @kind logic */
import type { WalkNode } from '@rotp/game-core';
import { collectCrossings } from '../../crossings';
import { overworldOrigin } from '../../flood/world-origin';
import { ENTRANCE_ORIGIN, TILE_PX } from '../hand-play.constants';
import type { NodeTest } from '../routes/walk-routes.type';

const BLOCK_PX = 16;
const FEET_PX = 7;

const blockKey = (x: number, y: number): string => `${Math.floor(x / BLOCK_PX)}:${Math.floor(y / BLOCK_PX)}`;

const entranceMats = (screens: readonly number[]): NodeTest => {
  const mats = new Set(screens.flatMap((screenIndex) => {
    const origin = overworldOrigin(screenIndex);
    return collectCrossings({ isIndoors: false, roomIndex: 0, owScreenIndex: screenIndex, items: [] }).entrances
      .filter((crossing) => crossing.origin === ENTRANCE_ORIGIN)
      .map(({ tile }) => blockKey(origin.x + tile.col * TILE_PX, origin.y + tile.row * TILE_PX));
  }));
  return ({ at }: WalkNode) => mats.has(blockKey(at.x, at.y + FEET_PX));
};

export { entranceMats };
