/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';
import { GRID } from './hand-play.constants';

const tileOf = (index: number): GridPos => ({ row: Math.floor(index / GRID), col: index % GRID });

const tracePath = (parents: Int32Array, goal: number, start: number): GridPos[] => {
  const path: GridPos[] = [];
  for (let at = goal; at !== start; at = parents[at] ?? start) path.push(tileOf(at));
  path.push(tileOf(start));
  return path.reverse();
};

export { tracePath };
