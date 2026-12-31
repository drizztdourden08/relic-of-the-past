/* @layer bridge-wasm @kind logic */
import { fluidNow } from './fluid-now';

const oldGivesWay = (): boolean => fluidNow.isCovered;

export { oldGivesWay };
