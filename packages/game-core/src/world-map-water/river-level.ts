/* @layer bridge-wasm @kind logic */
import { noiseAt } from './noise-at';
import { LOOP_TICKS, RIVER } from './world-map-water.constants';

const riverLevel = (course: number, lane: number, tick: number): number => {
  const drift = Math.floor((tick * RIVER.courseLoop) / LOOP_TICKS);
  const along = (course + drift + Math.floor(noiseAt(lane, 3) * RIVER.dashStep)) % RIVER.courseLoop;
  const dash = Math.floor(along / RIVER.dashStep);
  const chance = noiseAt(lane, dash + 40);
  if (chance < 0.3) return 0;
  const length = 3 + Math.floor(noiseAt(lane, dash + 80) * 6);
  const inside = along % RIVER.dashStep;
  if (inside >= length) return 0;
  return chance > 0.72 && inside === 1 ? 0.55 : 0.28;
};

export { riverLevel };
