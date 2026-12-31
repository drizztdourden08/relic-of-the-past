/* @layer bridge-wasm @kind data */
import { makeMistAir, makeRainAir } from '../../hd-weather/door-passes';
import { makeSnowAir } from '../../season-snow/snow-air';
import type { AirPass, MakePass } from './doors.type';

const AIR_PASSES: readonly MakePass<AirPass>[] = [makeSnowAir, makeMistAir, makeRainAir];

export { AIR_PASSES };
