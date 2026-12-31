/* @layer bridge-wasm @kind logic */
import { fluidNow } from './fluid-now';

const givesWay = (): boolean => fluidNow.isCovered && !fluidNow.hasLitCover;

export { givesWay };
