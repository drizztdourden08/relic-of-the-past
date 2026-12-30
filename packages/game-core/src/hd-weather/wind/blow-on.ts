/* @layer bridge-wasm @kind logic */
import { CALM_SPEED, GUST_SHARE, GUST_WAVES, LONGEST_STEP_MS, STORM_SPEED, WIND_WAY } from './wind.constants';
import type { Wind } from './wind.type';

const gustAt = (time: number): number => GUST_WAVES.reduce((sum, { perMs, share }) => sum + share * Math.sin(time * perMs), 0);

const blowOn = (before: Wind, storm: number, { time, passed }: { time: number; passed: number }): Wind => {
  const speed = (CALM_SPEED + (STORM_SPEED - CALM_SPEED) * storm) * (1 + GUST_SHARE * gustAt(time));
  const push = [WIND_WAY.x * speed, WIND_WAY.y * speed] as const;
  const seconds = Math.min(LONGEST_STEP_MS, Math.max(0, passed)) / 1000;
  return { push, drift: [before.drift[0] + push[0] * seconds, before.drift[1] + push[1] * seconds] };
};

export { blowOn };
