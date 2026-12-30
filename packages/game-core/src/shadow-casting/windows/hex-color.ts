/* @layer bridge-wasm @kind logic */
import { HEX } from './windows.constants';

const hexColor = (color: string): [number, number, number] => {
  const value = parseInt(color.slice(1), HEX);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
};

export { hexColor };
