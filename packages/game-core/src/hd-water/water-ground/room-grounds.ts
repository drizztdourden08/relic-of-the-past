/* @layer bridge-wasm @kind logic */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { cellFacts } from './cell-facts';
import { roomFlow } from './room-flow';
import { roomNatures } from './room-natures';
import { tileAtlas } from './tile-atlas';
import { CALM, WATER_PLANES } from './water-ground.constants';
import type { WaterGround, WaterKinds } from './water-ground.type';
import { wetCells } from './wet-cells';

const roomGrounds = (tiles: AreaTiles, layers: Uint16Array, kinds: WaterKinds): WaterGround[] => WATER_PLANES.flatMap((plane, at) => {
  const { cols, rows, attributes } = tiles;
  const words = layers.slice(at * cols * rows, (at + 1) * cols * rows), wet = wetCells(words, attributes);
  if (!wet.includes(true)) return [];
  return [{
    cols, rows, words, plane, isRoom: true, flow: roomFlow(words), kinds,
    atlas: tileAtlas(tiles, words), open: new Uint8Array(cols * rows).fill(CALM), ...cellFacts(words, attributes, roomNatures(attributes), cols),
  }];
});

export { roomGrounds };
