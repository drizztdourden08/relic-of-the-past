/* @layer bridge-wasm @kind logic */
import type { GridPos } from '@rotp/game-core';

const tracePath = (parents: Int32Array, goal: number, start: number, span: number): GridPos[] => {
  const tileOf = (index: number): GridPos => ({ row: Math.floor(index / span), col: index % span });
  const path: GridPos[] = [];
  for (let at = goal; at !== start; at = parents[at] ?? start) path.push(tileOf(at));
  path.push(tileOf(start));
  return path.reverse();
};

export { tracePath };
