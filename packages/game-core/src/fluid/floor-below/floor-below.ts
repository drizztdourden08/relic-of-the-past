/* @layer bridge-wasm @kind logic */
import type { FloorBelow } from '../empty-hole/hole-renderer';
import { fluidNow } from '../fluid-now';

const floorBelow = (): FloorBelow | null => fluidNow.below;

export { floorBelow };
