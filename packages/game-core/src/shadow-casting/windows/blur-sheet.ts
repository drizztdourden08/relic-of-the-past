/* @layer bridge-wasm @kind logic */
import { SHEET_CHANNELS } from './windows.constants';
import type { LightSheet, SheetLine } from './windows.type';

const blurLine = (from: Float32Array, to: Float32Array, { start, step, count }: SheetLine, reach: number): void => {
  let sum = 0;
  for (let index = 0; index < reach; index += 1) sum += from[start + index * step] ?? 0;
  for (let index = 0; index < count; index += 1) {
    if (index + reach < count) sum += from[start + (index + reach) * step] ?? 0;
    if (index > reach) sum -= from[start + (index - reach - 1) * step] ?? 0;
    to[start + index * step] = sum / (reach * 2 + 1);
  }
};

const blurOnce = ({ width, height, values }: LightSheet, reach: number): LightSheet => {
  const across = new Float32Array(values.length), out = new Float32Array(values.length);
  for (let channel = 0; channel < SHEET_CHANNELS; channel += 1) {
    for (let y = 0; y < height; y += 1) blurLine(values, across, { start: y * width * SHEET_CHANNELS + channel, step: SHEET_CHANNELS, count: width }, reach);
    for (let x = 0; x < width; x += 1) blurLine(across, out, { start: x * SHEET_CHANNELS + channel, step: width * SHEET_CHANNELS, count: height }, reach);
  }
  return { width, height, values: out };
};

const blurSheet = (sheet: LightSheet, reach: number): LightSheet => blurOnce(blurOnce(sheet, reach), reach);

export { blurSheet };
