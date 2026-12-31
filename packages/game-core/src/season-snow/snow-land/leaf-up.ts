/* @layer bridge-wasm @kind logic */
import { driftNoise } from './drift-noise';
import { CROWN, LEAF_UP } from './snow-land.constants';
import type { CellPlace, Facing } from './snow-land.type';
import { softStep } from './soft-step';

const leafUp = ({ up, down, rise }: Facing, { worldX, worldY }: CellPlace): number => {
  const isWide = rise > CROWN.wide, wander = (driftNoise(worldX, worldY, isWide ? LEAF_UP.wide : LEAF_UP.small, LEAF_UP.turn) - 0.5) * (isWide ? LEAF_UP.wideShare : LEAF_UP.smallShare);
  const fine = (driftNoise(worldX, worldY, LEAF_UP.fine, LEAF_UP.fineTurn) - 0.5) * LEAF_UP.fineShare;
  return softStep(LEAF_UP.from, LEAF_UP.to, up - CROWN.down * down + wander + fine);
};

export { leafUp };
