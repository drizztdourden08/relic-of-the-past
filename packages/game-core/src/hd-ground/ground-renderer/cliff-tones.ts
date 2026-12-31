/* @layer bridge-wasm @kind logic */
import { INK } from '../ground-kinds';
import { DRY_INK } from '../ground-surfaces';
import { colorsOf } from './colors-of';
import { fiveBit } from './five-bit';
import { LIP_SHARES, MOSS_SHARES, MOSS_STEPS, WALL_STEPS, WALL_TONE_STEP } from './ground-renderer.constants';
import type { FiveBitColor } from './ground-renderer.type';
import { rampAt } from './ramp-at';
import { rampTones } from './ramp-tones';

const cliffTones = (palette: Uint16Array): FiveBitColor[] => {
  const ramp = colorsOf(palette, [INK.rockLine, INK.rockDark, INK.rock, INK.soilDark, INK.soil]), [, , rock = [0, 0, 0], dark = [0, 0, 0], pale = [0, 0, 0]] = ramp;
  const grounds = colorsOf(palette, [INK.grass, INK.edge, DRY_INK.grass, DRY_INK.edge]), edge = fiveBit.of(palette[INK.edge] ?? 0);
  const moss = MOSS_STEPS.flatMap((level) => MOSS_SHARES.map((share) => fiveBit.blend(rampAt(ramp, level), edge, share)));
  return [...rampTones(ramp, WALL_STEPS, WALL_TONE_STEP), ...LIP_SHARES.map((share) => fiveBit.blend(pale, dark, share)), ...grounds, ...moss, fiveBit.blend(dark, rock, 0.4)];
};

export { cliffTones };
