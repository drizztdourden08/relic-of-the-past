/* @layer bridge-wasm @kind logic */
import { phaseOf, swayOf } from '../../shadow-casting/flame-sway';
import type { FlameNow } from '../../shadow-casting/flame-sway';
import type { BurningFire } from '../real-fire.type';
import { coalFires } from './coal-fires';
import { COVER_STEPS, FULL_SIZE, NO_BED, SMOKE_LEVELS, SMOKE_STEP, WAY_TURNS } from './fire-pass.constants';

const flameRows = ({ spot, size }: BurningFire, flame: FlameNow): number[] => {
  const { x, y, way, shape, boxes, bed, foot, hot, warm, id, beat } = spot, phase = phaseOf(id), sway = swayOf(phaseOf(beat), flame);
  const look = shape.sparks + 2 * COVER_STEPS[shape.cover] + Math.min(FULL_SIZE, size);
  return boxes.flatMap((box) => [
    ...box, x, y, WAY_TURNS[way], phase, shape.halfWidth, shape.height, look, foot, ...(bed ?? NO_BED), ...hot, sway.x, ...warm, sway.strength + SMOKE_STEP * Math.round(shape.smoke * SMOKE_LEVELS),
  ]);
};

const fireList = (fires: readonly BurningFire[], flame: FlameNow): Float32Array => Float32Array.from(fires.flatMap((fire) => {
  if (fire.spot.shape.cover !== 'coals') return flameRows(fire, flame);
  const { rows, small } = coalFires(fire, flame);
  return [...rows, ...(small ? flameRows(small, flame) : [])];
}));

export { fireList };
