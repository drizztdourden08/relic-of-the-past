/* @layer bridge-wasm @kind logic */
import { SPLASH_COLORS, SPLASH_ROW } from './water-life.constants';

const isSplashColor = (entry: number): boolean => entry >> 4 === SPLASH_ROW && SPLASH_COLORS.has(entry & 15);

export { isSplashColor };
