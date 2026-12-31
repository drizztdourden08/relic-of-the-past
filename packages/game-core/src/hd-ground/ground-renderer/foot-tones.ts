/* @layer bridge-wasm @kind logic */
import { colorsOf } from './colors-of';
import { fiveBit } from './five-bit';
import { EARTH_RAMP, FOOT_RAMP, FOOT_STEPS, FOOT_TONE_STEP } from './ground-renderer.constants';
import type { FiveBitColor } from './ground-renderer.type';
import { rampTones } from './ramp-tones';

const footTones = (palette: Uint16Array, row: number): FiveBitColor[] => {
  const own = (steps: readonly number[]): FiveBitColor[] => colorsOf(palette, steps.map((step) => row * 16 + step));
  const foot = own(FOOT_RAMP), earth = own(EARTH_RAMP), [black = [0, 0, 0], , middle = black, light = black] = foot, [low = black, plain = black, high = black] = earth;
  return [
    ...rampTones(foot, FOOT_STEPS, FOOT_TONE_STEP), low, plain, fiveBit.blend(middle, plain, 0.5), fiveBit.blend(low, black, 0.5),
    fiveBit.blend(middle, high, 0.35), fiveBit.blend(light, high, 0.35),
  ];
};

export { footTones };
