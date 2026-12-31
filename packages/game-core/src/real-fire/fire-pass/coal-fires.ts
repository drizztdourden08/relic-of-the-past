/* @layer bridge-wasm @kind logic */
import { phaseOf } from '../../shadow-casting/flame-sway';
import type { FlameNow } from '../../shadow-casting/flame-sway';
import { coalsNow } from '../coals';
import { LICK } from '../real-fire.constants';
import type { BurningFire, FireSpot } from '../real-fire.type';
import { LICK_BOX, NO_PIECES, NO_SPARK } from './fire-pass.constants';
import { fireRow } from './fire-row';

const smallAt = (spot: FireSpot, across: number, down: number): FireSpot => {
  const x = spot.x + across, y = spot.y + down;
  return { ...spot, id: `${spot.id}:${across.toFixed(2)}`, x, y, shape: LICK, box: [x - LICK_BOX.side, y - LICK_BOX.up, x + LICK_BOX.side, y + LICK_BOX.down] };
};

const coalFires = ({ spot, size }: BurningFire, flame: FlameNow): { row: number[]; small: BurningFire | null } => {
  const now = coalsNow(flame, phaseOf(spot.beat)), [age, seed] = now.spark ? [now.spark.age, now.spark.seed] : NO_SPARK;
  return {
    row: fireRow({ ...spot, slot: [age, seed, 0, 0] }, { size, row: NO_PIECES, power: now.glow }),
    small: now.flame && { spot: smallAt(spot, now.flame.x, now.flame.y), size: size * now.flame.size },
  };
};

export { coalFires };
