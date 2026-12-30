/* @layer bridge-wasm @kind logic */
import { GROVE_AREA, WOODS_AREA } from './grove.constants';

const isGroveNear = (area: number): boolean => area === GROVE_AREA || area === WOODS_AREA;

export { isGroveNear };
