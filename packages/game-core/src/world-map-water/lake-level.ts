/* @layer bridge-wasm @kind logic */
import { noiseAt } from './noise-at';
import { LOOP_TICKS } from './world-map-water.constants';

const TURN = Math.PI * 2;
const GLINT_TICKS = 6;

const wave = (x: number, y: number, turns: number): number => Math.sin(TURN * ((x + y) / 64 + turns));

const isGlint = (x: number, y: number, tick: number): boolean => {
  if (noiseAt(x, y) < 0.985) return false;
  const since = (tick + Math.floor(noiseAt(y, x) * LOOP_TICKS)) % (LOOP_TICKS / 2);
  return since < GLINT_TICKS;
};

const lakeLevel = (x: number, y: number, tick: number): number => {
  if (isGlint(x, y, tick)) return 0.8;
  const time = tick / LOOP_TICKS;
  const sway = 2.2 * Math.sin(TURN * (x / 32 + time));
  const crest = wave(0, (y + sway) * 9, time * 6) + 0.7 * wave(x * 5, y * 3, -time * 5) + 0.6 * wave(x * -3, y * 2, time * 3);
  if (crest > 1.75) return 0.36;
  return crest > 1.25 ? 0.18 : 0;
};

export { lakeLevel };
