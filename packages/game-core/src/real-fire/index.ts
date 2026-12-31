/* @layer bridge-wasm @kind barrel */
export { cleanFireTiles, withoutFire } from './clean-tiles';
export { areaFireKeepers, roomFireKeepers } from './fire-keepers';
export { areaFires, roomFires } from './fire-finding';
export { createFirePass } from './fire-pass';
export type { FirePass } from './fire-pass';
export { createFireAir, STILL_AIR } from './fire-air';
export type { FireAir } from './fire-air';
export { NO_FIRES } from './real-fire.constants';
export type { BurningFire, FireSpot } from './real-fire.type';
