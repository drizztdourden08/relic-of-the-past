/* @layer bridge-wasm @kind logic */
import { diceOf } from '../ground-surfaces';
import { DICE_SPAN, FRAME_MS, LARGE_TRAP, SPARK, SPARK_INKS, TIP_PX } from './ground-blades.constants';
import type { SparkBurst, SparkDot, TrapHit } from './ground-blades.type';

const inkAt = (share: number): number => {
  if (share < SPARK.hot) return SPARK_INKS.hot;
  return share < SPARK.warm ? SPARK_INKS.warm : SPARK_INKS.cool;
};

const sparkBurst = ({ at, way, size, isStuck, time: start }: TrapHit, time: number): SparkBurst => {
  const back = Math.atan2(-way[1], -way[0]), half = size / 2, reach = half - (isStuck ? TIP_PX.stuck : TIP_PX.bounced);
  const from = [at[0] + half + Math.sign(way[0]) * reach, at[1] + half + Math.sign(way[1]) * reach] as const;
  const dice = (spark: number, turn: number): number => diceOf(Math.floor(at[0]) + spark * 131 + turn * 17, Math.floor(at[1] + start)) / DICE_SPAN;
  const dotsOf = (spark: number): SparkDot[] => {
    const age = (time - start) / FRAME_MS - dice(spark, 4) * SPARK.late, lives = SPARK.livesLeast + dice(spark, 0) * (SPARK.lives - SPARK.late - SPARK.livesLeast);
    if (age < 0 || age >= lives) return [];
    const turn = back + (spark % 2 ? 1 : -1) * (SPARK.least + dice(spark, 1) * (SPARK.spread - SPARK.least)), speed = SPARK.speedLeast + dice(spark, 2) * (SPARK.speed - SPARK.speedLeast);
    const far = speed * (1 - SPARK.drag ** (age + 1)) / (1 - SPARK.drag), aside = (dice(spark, 3) - 0.5) * half * SPARK.aside, ink = inkAt(age / lives);
    const dotAt = (away: number): SparkDot => ({
      x: Math.round(from[0] + Math.cos(turn) * away + Math.sign(way[1]) * aside), y: Math.round(from[1] + Math.sin(turn) * away + Math.sign(way[0]) * aside), ink,
    });
    return age < lives * SPARK.warm ? [dotAt(far), dotAt(Math.max(0, far - 1.3))] : [dotAt(far)];
  };
  const isClear = ({ x, y }: SparkDot): boolean => !isStuck || size === LARGE_TRAP || Math.hypot(x + 0.5 - at[0] - half, y + 0.5 - at[1] - half) > half * SPARK.clear;
  return { from, dots: Array.from({ length: SPARK.count }, (_, spark) => dotsOf(spark)).flat().filter(isClear) };
};

export { sparkBurst };
