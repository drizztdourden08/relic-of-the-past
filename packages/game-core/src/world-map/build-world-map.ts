/* @layer bridge-wasm @kind logic */
import { colourOf } from './colour-of';
import { tileAt } from './tile-at';
import { MAP_TILES, PALETTE_AT, TILE_PX, WATER_COLOURS } from './world-map.constants';
import type { WorldMapPicture, WorldMapSide, WorldMapSource } from './world-map.type';

const buildWorldMap = (source: WorldMapSource, side: WorldMapSide): WorldMapPicture => {
  const size = MAP_TILES * TILE_PX;
  const colours = new Uint8ClampedArray(size * size * 4);
  const water = new Uint8Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tile = tileAt(source, side, Math.floor(x / TILE_PX), Math.floor(y / TILE_PX));
      const entry = (source.graphics[(tile * TILE_PX + (y % TILE_PX)) * TILE_PX + (x % TILE_PX)] ?? 0) & 0x7f;
      const at = y * size + x;
      colours.set([...colourOf(source.palette, PALETTE_AT[side] + entry), 255], at * 4);
      water[at] = WATER_COLOURS[side].has(entry) ? 1 : 0;
    }
  }
  return { size, colours, water };
};

export { buildWorldMap };
