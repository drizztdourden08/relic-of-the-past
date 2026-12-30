/* @layer bridge-wasm @kind logic */
import { driftNoise } from './drift-noise';
import { LEAVES } from './snow-depth.constants';
import type { CellPlace, SnowDraft } from './snow-land.type';
import { softStep } from './soft-step';
import { riseAt } from './surface-at';
import { valueAt } from './value-at';

const leavesDepth = ({ scene, shares, edges }: SnowDraft, { cell, worldX, worldY }: CellPlace): number => {
  const share = valueAt(shares, cell), isWide = riseAt(scene, cell) > LEAVES.wide;
  if (share <= 0) return 0;
  const lumps = LEAVES.least + driftNoise(worldX, worldY, isWide ? LEAVES.wideSize : LEAVES.smallSize, LEAVES.turn), rim = LEAVES.edge + LEAVES.inner * softStep(0, LEAVES.innerTo, valueAt(edges, cell));
  return (isWide ? LEAVES.wideFull : LEAVES.smallFull) * share * lumps * rim + (share - LEAVES.crownFrom) * LEAVES.crown;
};

export { leavesDepth };
