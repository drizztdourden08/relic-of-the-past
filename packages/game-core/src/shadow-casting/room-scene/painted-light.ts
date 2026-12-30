/* @layer bridge-wasm @kind logic */
import type { RoomPaintedLight } from '@rotp/game-data';
import { TILE_PX } from '../area-tiles';
import type { AreaTiles } from '../area-tiles';
import { FULL_CHANNEL, GLASS_CHANNELS, PAINTED_MARK, ROOM_CELLS, ROOM_SIDE, ROOM_TILES } from './room-scene.constants';
import { tileColors } from './tile-colors';

const paintedLight = (out: Uint8Array, tiles: AreaTiles, { layer, cells }: RoomPaintedLight): void => {
  const colorsOf = tileColors(tiles), isLayer = layer === 1;
  for (const [col, row, plainWord] of cells) {
    const word = isLayer ? tiles.words[ROOM_CELLS + row * ROOM_TILES + col] ?? 0 : plainWord;
    for (const { x, y, color } of colorsOf(word)) {
      out.set([...color, isLayer ? PAINTED_MARK : FULL_CHANNEL], ((row * TILE_PX + y) * ROOM_SIDE + col * TILE_PX + x) * GLASS_CHANNELS);
    }
  }
};

export { paintedLight };
