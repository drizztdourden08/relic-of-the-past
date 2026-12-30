/* @layer bridge-wasm @kind logic */
import type { CellBox } from '../../shadow-casting-types';
import { TILE_PX } from '../area-tiles';
import type { AreaSize, GroundBase } from './height-scene.type';
import { bridgeCells } from './bridge-cells';

const flatDecks = (base: GroundBase, bridges: readonly CellBox[], { cols, width }: AreaSize): GroundBase => {
  const { tiles, heights, plan, faces, normalX, normalY } = base;
  for (const cell of bridgeCells(bridges, cols)) {
    const level = tiles[cell], start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    if (typeof level !== 'number') continue;
    for (let from = start; from < start + TILE_PX * width; from += width) {
      for (const heightsOfDeck of [heights, plan]) heightsOfDeck.fill(level, from, from + TILE_PX);
      for (const flat of [faces, normalX, normalY]) flat?.fill(0, from, from + TILE_PX);
    }
  }
  return base;
};

export { flatDecks };
