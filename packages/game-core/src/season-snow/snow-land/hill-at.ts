/* @layer bridge-wasm @kind logic */
import { driftNoise } from './drift-noise';
import { HILL } from './snow-depth.constants';
import type { CellPlace } from './snow-land.type';

const hillAt = ({ worldX, worldY }: CellPlace): number => driftNoise(worldX, worldY, HILL.wide, HILL.wideTurn) * HILL.wideShare + driftNoise(worldX, worldY, HILL.small, HILL.smallTurn) * HILL.smallShare;

export { hillAt };
