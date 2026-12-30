/* @layer bridge-wasm @kind logic */
import { HEX } from './windows.constants';
import type { Rgb } from './windows.type';

const hexColor = (color: string): Rgb => {
  const value = parseInt(color.slice(1), HEX);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
};

export { hexColor };
