/* @layer bridge-wasm @kind logic */
import { phaseOf } from '../../shadow-casting/flame-sway';
import type { FlameNow } from '../../shadow-casting/flame-sway';
import { coalsNow } from '../coals';
import { LICK } from '../real-fire.constants';
import type { BurningFire, FireSpot } from '../real-fire.type';
import { COVER_STEPS, FULL_SIZE, LICK_BOX, NO_BED, NO_SPARK, WAY_TURNS } from './fire-pass.constants';

const smallAt = (spot: FireSpot, across: number, down: number): FireSpot => {
  const x = spot.x + across, y = spot.y + down;
  return { ...spot, x, y, shape: LICK, boxes: [[x - LICK_BOX.side, y - LICK_BOX.up, x + LICK_BOX.side, y + LICK_BOX.down]], bed: null };
};

const coalFires = ({ spot, size }: BurningFire, flame: FlameNow): { rows: number[]; small: BurningFire | null } => {
  const { x, y, way, shape, boxes, foot, hot, warm, id, beat } = spot, phase = phaseOf(beat), now = coalsNow(flame, phase);
  const look = 2 * COVER_STEPS[shape.cover] + Math.min(FULL_SIZE, size), [age, seed] = now.spark ? [now.spark.age, now.spark.seed] : NO_SPARK;
  return {
    rows: boxes.flatMap((box) => [...box, x, y, WAY_TURNS[way], phaseOf(id), shape.halfWidth, shape.height, look, foot, age, seed, ...NO_BED.slice(2), ...hot, now.glow, ...warm, 1]),
    small: now.flame && { spot: smallAt(spot, now.flame.x, now.flame.y), size: size * now.flame.size },
  };
};

export { coalFires };
