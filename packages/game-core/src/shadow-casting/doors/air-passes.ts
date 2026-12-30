/* @layer bridge-wasm @kind data */
import { makeMistAir, makeRainAir } from '../../hd-weather/door-passes';
import type { AirPass, MakePass } from './doors.type';

const AIR_PASSES: readonly MakePass<AirPass>[] = [makeMistAir, makeRainAir];

export { AIR_PASSES };
