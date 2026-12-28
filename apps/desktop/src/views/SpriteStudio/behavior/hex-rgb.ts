/* @layer renderer-components @kind logic */
import { HEX_RADIX } from './studio-art.constants';

const RED = 1;
const GREEN = 3;
const BLUE = 5;
const END = 7;

const hexRgb = (hex: string): [number, number, number] => [
  parseInt(hex.slice(RED, GREEN), HEX_RADIX),
  parseInt(hex.slice(GREEN, BLUE), HEX_RADIX),
  parseInt(hex.slice(BLUE, END), HEX_RADIX),
];

export { hexRgb };
