/* @layer bridge-wasm @kind logic */
import type { GroundBase } from '../height-scene';
import { cellPixels } from './cell-pixels';

const openLedges = (base: GroundBase): GroundBase => {
  const plan = base.plan.slice();
  for (const [cell, tile] of base.tiles.entries()) if (tile === 'cliff') for (const at of cellPixels(cell)) plan[at] = base.heights[at] ?? 0;
  return { ...base, plan };
};

export { openLedges };
