/* @layer bridge-wasm @kind logic */
import type { FlameNow } from '../../shadow-casting/flame-sway';
import { BREATHS, FLAME_PLACE, FLAMES, LIFT, SEEDS, SPARKS } from './coals.constants';
import type { CoalsNow } from './coals.type';
import { happeningNow } from './happening-now';
import { shareOf } from './share-of';

const breathAt = (time: number, phase: number): number =>
  BREATHS.reduce((sum, { seconds, share }, at) => sum + share * (0.5 + 0.5 * Math.sin(2 * Math.PI * (time / seconds + phase * (at + 1)))), 0);

const coalsNow = ({ amount, time }: FlameNow, phase: number): CoalsNow => {
  if (amount <= 0) return { glow: 0.5, spark: null, flame: null, lift: 0 };
  const spark = happeningNow(time, SPARKS, phase + SEEDS.spark), lick = happeningNow(time, FLAMES, phase + SEEDS.flame);
  const size = lick ? Math.sin(Math.PI * lick.age) ** 0.7 : 0;
  return {
    glow: breathAt(time, phase), spark,
    flame: lick && { x: (shareOf(lick.seed, SEEDS.x) - 0.5) * 2 * FLAME_PLACE.x, y: shareOf(lick.seed, SEEDS.y) * (FLAME_PLACE.up + FLAME_PLACE.down) - FLAME_PLACE.up, size },
    lift: amount * (LIFT.spark * (spark ? (1 - spark.age) ** 2 : 0) + LIFT.flame * size),
  };
};

export { coalsNow };
