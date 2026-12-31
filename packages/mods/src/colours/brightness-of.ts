/* @layer packages @kind logic */
import { CHANNEL_BEND, CHANNEL_WEIGHTS } from './brightness-of.constants';

const bright = (channel: number): number => {
  const part = channel / 255;
  return part <= CHANNEL_BEND ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
};

const brightnessOf = (hex: string): number =>
  CHANNEL_WEIGHTS.reduce((sum, weight, at) => sum + weight * bright(Number.parseInt(hex.slice(1 + at * 2, 3 + at * 2), 16)), 0);

export { brightnessOf };
