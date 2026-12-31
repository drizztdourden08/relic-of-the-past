/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../../shadow-casting/area-tiles';
import { distancesToRim } from './distances-to-rim';
import { distancesToTop } from './distances-to-top';
import { ROOM_CELLS, ROOM_PIXELS, ROOM_TILES, TILE } from './hole-mask.constants';
import type { HoleRoom } from './hole-mask.type';
import { holePixels } from './hole-pixels';
import { wallInks } from './wall-inks';

const holeRoomOf = (tiles: AreaTiles): HoleRoom | null => {
  const isHole = holePixels(tiles);
  if (!isHole) return null;
  const spots = new Uint32Array(isHole.reduce((sum, hole) => sum + hole, 0));
  let count = 0;
  for (let at = 0; at < isHole.length; at += 1) {
    if (!isHole[at]) continue;
    spots[count] = at;
    count += 1;
  }
  const rim = distancesToRim(isHole, spots, ROOM_PIXELS), top = distancesToTop(isHole, ROOM_PIXELS);
  const far = new Uint8Array(isHole.length * 2), cells = new Uint8Array(ROOM_CELLS);
  for (const at of spots) {
    far[at * 2] = rim[at] ?? 0;
    far[at * 2 + 1] = top[at] ?? 0;
    cells[Math.floor(at / ROOM_PIXELS / TILE) * ROOM_TILES + Math.floor((at % ROOM_PIXELS) / TILE)] = 1;
  }
  return { far, wall: wallInks(tiles), cells };
};

export { holeRoomOf };
