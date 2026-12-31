/* @layer bridge-wasm @kind logic */
import { driftNoise } from './drift-noise';
import { WILD } from './snow-land.constants';
import type { CellPlace } from './snow-land.type';
import { softStep } from './soft-step';

const wildUp = ({ worldX, worldY }: CellPlace): number =>
  softStep(WILD.from, WILD.to, driftNoise(worldX, worldY * WILD.slant, WILD.size, WILD.turn) * WILD.share + driftNoise(worldX, worldY, WILD.fine, WILD.fineTurn) * (1 - WILD.share));

export { wildUp };
