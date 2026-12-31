/* @layer bridge-wasm @kind logic */
import { fluidNow } from './fluid-now';

const oldGivesWay = (): boolean => fluidNow.isCovered && fluidNow.old !== null;

export { oldGivesWay };
