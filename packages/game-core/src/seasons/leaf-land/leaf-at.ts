/* @layer bridge-wasm @kind logic */
import { leafDrawing } from './leaf-drawing';
import { leafTone } from './leaf-tone';
import type { LeafSpot, LeafTree, Scatter } from './leaf-land.type';

const leafAt = ({ land: { isDark }, dice }: Scatter, tree: LeafTree, x: number, y: number): LeafSpot => {
  const tone = leafTone(tree, isDark, dice);
  return [x, y, tone, leafDrawing(tone, dice)];
};

export { leafAt };
