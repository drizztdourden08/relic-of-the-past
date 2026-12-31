/* @layer bridge-wasm @kind logic */
import { DRAWINGS, LEAF_TONES, TURNED_PARTS } from './leaf-land.constants';
import type { LeafDice } from './leaf-land.type';

const leafDrawing = (tone: number, { next }: LeafDice): number => {
  const dice = next(), isCurled = (tone === LEAF_TONES.brown || tone === LEAF_TONES.dry) && next() < 0.65;
  const kind = isCurled ? DRAWINGS.curled : DRAWINGS.steps.filter((step) => dice >= step).length;
  return kind * DRAWINGS.views + (TURNED_PARTS[Math.floor(next() * TURNED_PARTS.length)] ?? 0);
};

export { leafDrawing };
