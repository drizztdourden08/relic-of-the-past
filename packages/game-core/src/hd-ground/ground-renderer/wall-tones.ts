/* @layer bridge-wasm @kind logic */
import { INK } from '../ground-kinds';
import { DRY_INK } from '../ground-surfaces';
import { fiveBit } from './five-bit';
import { FOOT_STEPS, FOOT_TONE_STEP, LIP_SHARES, MOSS_SHARES, MOSS_STEPS, WALL_STEPS, WALL_TONE_STEP } from './ground-renderer.constants';
import type { FiveBitColor } from './ground-renderer.type';

const rampAt = (ramp: readonly FiveBitColor[], level: number): FiveBitColor => {
  const low = Math.min(ramp.length - 1, Math.floor(level)), dark = ramp[low] ?? [0, 0, 0];
  return fiveBit.blend(dark, ramp[low + 1] ?? dark, level - low);
};

const rampTones = (ramp: readonly FiveBitColor[], count: number, step: number): FiveBitColor[] => Array.from({ length: count }, (_, at) => rampAt(ramp, at * step));

const colorsOf = (palette: Uint16Array, inks: readonly number[]): FiveBitColor[] => inks.map((ink) => fiveBit.of(palette[ink] ?? 0));

const roomWallTones = (palette: Uint16Array): FiveBitColor[] => rampTones(colorsOf(palette, [0x29, 0x2a, 0x2b, 0x2c, 0x2d]), WALL_STEPS, WALL_TONE_STEP);

const cliffTones = (palette: Uint16Array): FiveBitColor[] => {
  const ramp = colorsOf(palette, [INK.rockLine, INK.rockDark, INK.rock, INK.soilDark, INK.soil]), [, , rock = [0, 0, 0], dark = [0, 0, 0], pale = [0, 0, 0]] = ramp;
  const grounds = colorsOf(palette, [INK.grass, INK.edge, DRY_INK.grass, DRY_INK.edge]), edge = fiveBit.of(palette[INK.edge] ?? 0);
  const moss = MOSS_STEPS.flatMap((level) => MOSS_SHARES.map((share) => fiveBit.blend(rampAt(ramp, level), edge, share)));
  return [...rampTones(ramp, WALL_STEPS, WALL_TONE_STEP), ...LIP_SHARES.map((share) => fiveBit.blend(pale, dark, share)), ...grounds, ...moss, fiveBit.blend(dark, rock, 0.4)];
};

const footTones = (palette: Uint16Array, row: number): FiveBitColor[] => {
  const own = (steps: readonly number[]): FiveBitColor[] => colorsOf(palette, steps.map((step) => row * 16 + step));
  const foot = own([9, 13, 15, 14]), earth = own([10, 11, 12]), [black = [0, 0, 0], , middle = black, light = black] = foot, [low = black, plain = black, high = black] = earth;
  return [
    ...rampTones(foot, FOOT_STEPS, FOOT_TONE_STEP), low, plain, fiveBit.blend(middle, plain, 0.5), fiveBit.blend(low, black, 0.5),
    fiveBit.blend(middle, high, 0.35), fiveBit.blend(light, high, 0.35),
  ];
};

export { cliffTones, footTones, roomWallTones };
