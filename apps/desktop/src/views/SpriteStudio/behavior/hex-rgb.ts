/* @layer renderer-components @kind logic */
import { BLUE, END, GREEN, RED } from './hex-rgb.constants';
import { HEX_RADIX } from './studio-art.constants';

const hexRgb = (hex: string): [number, number, number] => [
  parseInt(hex.slice(RED, GREEN), HEX_RADIX),
  parseInt(hex.slice(GREEN, BLUE), HEX_RADIX),
  parseInt(hex.slice(BLUE, END), HEX_RADIX),
];

export { hexRgb };
