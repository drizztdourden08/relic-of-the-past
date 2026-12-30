/* @layer bridge-wasm @kind logic */
import { SAME_SPLASH_MS, SAME_SPLASH_PX } from './water-life.constants';
import type { Splash } from './water-life.type';

const isNewSplash = ({ x, foot, start }: Splash, known: readonly Splash[]): boolean =>
  !known.some((other) => start - other.start < SAME_SPLASH_MS && Math.hypot(x - other.x, foot - other.foot) < SAME_SPLASH_PX);

export { isNewSplash };
