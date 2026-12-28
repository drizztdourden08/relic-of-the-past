/* @layer shared-storage @kind logic */
import { colorWord } from './color-word';
import { HEX, RED_SHIFT, GREEN_SHIFT } from './hex-word.constants';

const hexWord = (hex: string): number => {
  const value = Number.parseInt(hex.slice(1), HEX);
  return colorWord((value >> RED_SHIFT) & 0xff, (value >> GREEN_SHIFT) & 0xff, value & 0xff);
};

export { hexWord };
