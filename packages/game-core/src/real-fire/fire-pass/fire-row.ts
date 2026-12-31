/* @layer bridge-wasm @kind logic */
import type { FireSpot } from '../real-fire.type';
import { COVER_STEPS, FULL_SIZE, NO_BOX, WAY_TURNS } from './fire-pass.constants';

const fireRow = ({ box, x, y, way, shape, bed, slot, foot, hot }: FireSpot, { size, row, power }: { size: number; row: number; power: number }): number[] => [
  ...box, x, y, WAY_TURNS[way], row, shape.halfWidth, shape.height + (shape.below ?? 0), COVER_STEPS[shape.cover] + Math.min(FULL_SIZE, size), foot, ...(bed ?? NO_BOX), ...hot, power, ...(slot ?? NO_BOX),
];

export { fireRow };
