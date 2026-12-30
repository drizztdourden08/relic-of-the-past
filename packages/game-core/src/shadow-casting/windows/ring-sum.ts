/* @layer bridge-wasm @kind logic */
import { blurSheet } from './blur-sheet';
import { FULL_PIXELS, LEAST_SHARE, SHEET_CHANNELS } from './windows.constants';
import type { GlowRing, LightSheet } from './windows.type';

const brightestOf = ({ values }: LightSheet): number => {
  let brightest = 0;
  for (let at = SHEET_CHANNELS - 1; at < values.length; at += SHEET_CHANNELS) brightest = Math.max(brightest, values[at] ?? 0);
  return Math.max(brightest, Number.EPSILON);
};

const powerOf = ({ values }: LightSheet): number => {
  let pixels = 0;
  for (let at = SHEET_CHANNELS - 1; at < values.length; at += SHEET_CHANNELS) pixels += values[at] ?? 0;
  return Math.min(1, Math.max(LEAST_SHARE, Math.sqrt(FULL_PIXELS / Math.max(1, pixels))));
};

const ringSum = (sheet: LightSheet, rings: readonly GlowRing[]): LightSheet => {
  const values = new Float32Array(sheet.values.length), power = powerOf(sheet);
  for (const { reach, share } of rings) {
    const ring = blurSheet(sheet, reach), scale = (share * power) / brightestOf(ring);
    for (const [at, value] of ring.values.entries()) values[at] = (values[at] ?? 0) + value * scale;
  }
  return { ...sheet, values };
};

export { ringSum };
