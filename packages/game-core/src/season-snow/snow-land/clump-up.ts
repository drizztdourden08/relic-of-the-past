/* @layer bridge-wasm @kind logic */
import { driftNoise } from './drift-noise';
import { CLUMP, CROWN } from './snow-land.constants';
import type { CellPlace, Facing } from './snow-land.type';
import { softStep } from './soft-step';

const clumpUp = ({ down, rise }: Facing, { worldX, worldY }: CellPlace): number => {
  if (rise > CROWN.high || down <= CLUMP.downFrom) return 0;
  const lump = driftNoise(worldX, worldY * CLUMP.slant, CLUMP.size, CLUMP.turn) * CLUMP.share + driftNoise(worldX, worldY * CLUMP.fineSlant, CLUMP.fine, CLUMP.fineTurn) * CLUMP.fineShare;
  return softStep(CLUMP.from, CLUMP.to, lump) * CLUMP.most;
};

export { clumpUp };
