/* @layer bridge-wasm @kind logic */
import type { WaterTone } from './world-map-water.type';

const toneBrightness = ([red, green, blue]: WaterTone): number => red + green + blue;

export { toneBrightness };
