/* @layer bridge-wasm @kind logic */
import type { Point } from './dev-tools.type';
import { SCREEN_MASK, SCREEN_PX, SCREEN_ROW_SHIFT } from './overworld-screens.constants';

const screenCorner = (screen: number): Point => ({
  x: (screen & SCREEN_MASK) * SCREEN_PX,
  y: ((screen >> SCREEN_ROW_SHIFT) & SCREEN_MASK) * SCREEN_PX,
});

export { screenCorner };
