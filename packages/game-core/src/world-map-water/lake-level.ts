/* @layer bridge-wasm @kind logic */
import { noiseAt } from './noise-at';
import { LAKE, LOOP_TICKS, TURN } from './world-map-water.constants';

const wave = (x: number, y: number, turns: number): number => Math.sin(TURN * ((x + y) / 64 + turns));

const isGlint = (x: number, y: number, tick: number): boolean => {
  if (noiseAt(x, y) < LAKE.glintShare) return false;
  const since = (tick + Math.floor(noiseAt(y, x) * LOOP_TICKS)) % (LOOP_TICKS / 2);
  return since < LAKE.glintTicks;
};

const lakeLevel = (x: number, y: number, tick: number): number => {
  if (isGlint(x, y, tick)) return 0.8;
  const time = tick / LOOP_TICKS;
  const sway = 2.2 * Math.sin(TURN * (x / 32 + time));
  const crest = wave(0, (y + sway) * 9, time * 6) + 0.7 * wave(x * 6, y * 4, -time * 5) + 0.6 * wave(x * -4, y * 3, time * 3);
  if (crest > 1.85) return 0.36;
  return crest > 1.4 ? 0.18 : 0;
};

export { lakeLevel };
