/* @layer bridge-wasm @kind data */
import { makeRainAir } from '../../hd-weather/door-passes';
import type { AirPass, MakePass } from './doors.type';

const AIR_PASSES: readonly MakePass<AirPass>[] = [makeRainAir];

export { AIR_PASSES };
