/* @layer bridge-wasm @kind barrel */
export { cleanFireTiles, withoutFire } from './clean-tiles';
export { createFireKeeper } from './create-fire-keeper';
export type { FireKeeper } from './create-fire-keeper';
export { areaFires, roomFires } from './fire-finding';
export { createFirePass } from './fire-pass';
export type { FirePass } from './fire-pass';
export type { BurningFire, FireSpot } from './real-fire.type';
