/* @layer bridge-wasm @kind logic */
import { CLUMP, CROWN, FLAT_UP, LEAF_UP, WILD } from './snow-land.constants';
import type { CellPlace } from './snow-land.type';
import { driftNoise } from './drift-noise';
import { softStep } from './soft-step';

interface Facing {
  down: number;
  up: number;
  rise: number;
}

const flatUp = ({ up, down }: Facing): number => softStep(FLAT_UP.from, FLAT_UP.to, up - FLAT_UP.down * Math.max(down, 0));

const leafUp = ({ up, down, rise }: Facing, { worldX, worldY }: CellPlace): number => {
  const isWide = rise > CROWN.wide, wander = (driftNoise(worldX, worldY, isWide ? LEAF_UP.wide : LEAF_UP.small, LEAF_UP.turn) - 0.5) * (isWide ? LEAF_UP.wideShare : LEAF_UP.smallShare);
  const fine = (driftNoise(worldX, worldY, LEAF_UP.fine, LEAF_UP.fineTurn) - 0.5) * LEAF_UP.fineShare;
  return softStep(LEAF_UP.from, LEAF_UP.to, up - CROWN.down * down + wander + fine);
};

const clumpUp = ({ down, rise }: Facing, { worldX, worldY }: CellPlace): number => {
  if (rise > CROWN.high || down <= CLUMP.downFrom) return 0;
  const lump = driftNoise(worldX, worldY * CLUMP.slant, CLUMP.size, CLUMP.turn) * CLUMP.share + driftNoise(worldX, worldY * CLUMP.fineSlant, CLUMP.fine, CLUMP.fineTurn) * CLUMP.fineShare;
  return softStep(CLUMP.from, CLUMP.to, lump) * CLUMP.most;
};

const wildUp = ({ worldX, worldY }: CellPlace): number =>
  softStep(WILD.from, WILD.to, driftNoise(worldX, worldY * WILD.slant, WILD.size, WILD.turn) * WILD.share + driftNoise(worldX, worldY, WILD.fine, WILD.fineTurn) * (1 - WILD.share));

export { clumpUp, flatUp, leafUp, wildUp };
export type { Facing };
