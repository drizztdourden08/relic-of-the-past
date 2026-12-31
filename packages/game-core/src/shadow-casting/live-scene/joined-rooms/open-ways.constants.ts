/* @layer bridge-wasm @kind constants */
import { SCREEN_TILES } from '../../core-frame/core-frame.constants';

const LAST = SCREEN_TILES - 1;
const SIDES = [
  { at: (along: number, deep: number): number => along * SCREEN_TILES + deep },
  { at: (along: number, deep: number): number => along * SCREEN_TILES + LAST - deep },
  { at: (along: number, deep: number): number => deep * SCREEN_TILES + along },
  { at: (along: number, deep: number): number => (LAST - deep) * SCREEN_TILES + along },
] as const;

export { SIDES };
