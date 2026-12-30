/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { kindsOf } from './kinds-of';
import { roomFlow } from './room-flow';
import { roomNatures } from './room-natures';
import { tileAtlas } from './tile-atlas';
import { CALM, ROOM_COLORS, ROOM_TONES, WATER_PLANES } from './water-ground.constants';
import type { WaterGround } from './water-ground.type';
import { wetCells } from './wet-cells';

const roomGrounds = (tiles: AreaTiles, layers: Uint16Array): WaterGround[] => WATER_PLANES.flatMap((plane, at) => {
  const { cols, rows, attributes } = tiles;
  const words = layers.slice(at * cols * rows, (at + 1) * cols * rows), wet = wetCells(words, attributes);
  if (!wet.includes(true)) return [];
  return [{
    cols, rows, words, plane, flow: roomFlow(words), kinds: kindsOf(ROOM_COLORS, ROOM_TONES),
    atlas: tileAtlas(tiles, words), natures: roomNatures(attributes), open: new Uint8Array(cols * rows).fill(CALM),
  }];
});

export { roomGrounds };
