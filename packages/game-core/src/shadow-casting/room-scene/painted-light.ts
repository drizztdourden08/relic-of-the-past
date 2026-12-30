/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { GLASS_CHANNELS, PAINTED_MARK, ROOM_CELLS, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';
import { tileColors } from './tile-colors';

const paintedLight = (out: Uint8Array, tiles: AreaTiles): void => {
  const colorsOf = tileColors(tiles);
  for (let cell = 0; cell < ROOM_CELLS; cell += 1) {
    const left = (cell % ROOM_TILES) * TILE_PX, top = Math.floor(cell / ROOM_TILES) * TILE_PX;
    for (const { x, y, color } of colorsOf(tiles.words[ROOM_CELLS + cell] ?? 0)) {
      out.set([...color, PAINTED_MARK], ((top + y) * ROOM_SIDE + left + x) * GLASS_CHANNELS);
    }
  }
};

export { paintedLight };
