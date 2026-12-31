/* @layer bridge-wasm @kind logic */
import type { WalkNode } from '@rotp/game-core';
import { collectCrossings } from '../../crossings';
import { overworldOrigin } from '../../flood/world-origin';
import { ENTRANCE_ORIGIN, TILE_PX } from '../hand-play.constants';
import { DOORSTEP_PX, FEET_PX, MAT_PX } from './exits.constants';
import type { WorldPoint } from '../hand-play.type';
import type { NodeTest } from '../routes/walk-routes.type';

const blockKey = (x: number, y: number): string => `${Math.floor(x / MAT_PX)}:${Math.floor(y / MAT_PX)}`;

const isBeside = ({ x, y }: WorldPoint, mat: WorldPoint): boolean =>
  Math.abs(mat.x - x) <= DOORSTEP_PX && Math.abs(mat.y - y - FEET_PX) <= DOORSTEP_PX;

const entranceMats = (screens: readonly number[], doorstep: WorldPoint | null): NodeTest => {
  const mats = new Set(screens.flatMap((screenIndex) => {
    const origin = overworldOrigin(screenIndex);
    return collectCrossings({ isIndoors: false, roomIndex: 0, owScreenIndex: screenIndex, items: [] }).entrances
      .filter((crossing) => crossing.origin === ENTRANCE_ORIGIN)
      .map(({ tile }) => ({ x: origin.x + tile.col * TILE_PX, y: origin.y + tile.row * TILE_PX }))
      .filter((mat) => doorstep === null || !isBeside(doorstep, mat))
      .map(({ x, y }) => blockKey(x, y));
  }));
  return ({ at }: WalkNode) => mats.has(blockKey(at.x, at.y + FEET_PX));
};

export { entranceMats };
