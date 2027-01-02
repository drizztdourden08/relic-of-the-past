/* @layer bridge-wasm @kind logic */
import { driftNoise } from './drift-noise';
import { ROAD } from './snow-depth.constants';
import type { CellPlace, SnowDraft } from './snow-land.type';
import { softStep } from './soft-step';
import { valueAt } from './value-at';

const roadShare = ({ roads }: SnowDraft, { cell, worldX, worldY }: CellPlace): number => {
  const way = valueAt(roads, cell);
  if (way === 0) return 1;
  const worn = softStep(ROAD.beside, ROAD.middle, way) * (1 - softStep(ROAD.wide, ROAD.open, way));
  const patch = driftNoise(worldX, worldY * ROAD.stretch, ROAD.size, ROAD.turn) * ROAD.large + driftNoise(worldX, worldY, ROAD.fine, ROAD.fineTurn) * ROAD.small;
  const edge = Math.max(1 - (1 - ROAD.edge) * softStep(0, ROAD.slope, way), softStep(ROAD.wide, ROAD.open, way));
  return edge + (patch * ROAD.most - edge) * worn;
};

export { roadShare };
