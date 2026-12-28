/* @layer shared-storage @kind logic */
import { colorWord } from './color-word';

const HEX = 16;

const RED_SHIFT = 16;

const GREEN_SHIFT = 8;

const hexWord = (hex: string): number => {
  const value = Number.parseInt(hex.slice(1), HEX);
  return colorWord((value >> RED_SHIFT) & 0xff, (value >> GREEN_SHIFT) & 0xff, value & 0xff);
};

export { hexWord };
