/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import { amongPixels } from './among-pixels';
import { baseField } from './base-field';
import { openFloor } from './open-floor';
import type { IsPixel, RoomLevels, TilePixel } from './room-scene.type';
import { NEAR_CELLS, OWN_MARK, ROOM_CELLS, ROOM_SIDE, ROOM_TILES, SHADE_MARKS, SIDE_SHARE, UNDER_TOP } from './room-scene.constants';
import { sideShade } from './side-shade';
import { standingBases } from './standing-bases';

const markStandingFeet = (feet: Uint8Array, { isStanding, isWall }: RoomLevels, floor: readonly TilePixel[]): void => {
  const isFloor = amongPixels(floor), open = openFloor(isStanding, floor), isOpen: IsPixel = (x, y) => open[y * ROOM_SIDE + x] === 1;
  const base = baseField(standingBases(isStanding, { isFloor, isOpen }));

  const markPixel = (x: number, y: number, isThing: boolean): void => {
    const at = y * ROOM_SIDE + x, isLaid = isThing && isFloor(x, y), isUnder = isLaid && !isOpen(x, y);
    const side = isUnder ? UNDER_TOP : SIDE_SHARE * sideShade(isStanding, open, { x: x + 0.5, y: y + 0.5 });
    const both = 1 - (1 - (base[at] ?? 0)) * (1 - side);
    feet[at] = (isThing && !isLaid ? OWN_MARK : 0) + Math.round(both * SHADE_MARKS);
  };

  for (let cell = 0; cell < ROOM_CELLS; cell += 1) {
    if (isWall[cell] === 1 || !NEAR_CELLS.some((way) => isStanding[cell + way] === 1)) continue;
    const left = (cell % ROOM_TILES) * TILE_PX, top = Math.floor(cell / ROOM_TILES) * TILE_PX;
    for (let y = top; y < top + TILE_PX; y += 1) for (let x = left; x < left + TILE_PX; x += 1) markPixel(x, y, isStanding[cell] === 1);
  }
};

export { markStandingFeet };
