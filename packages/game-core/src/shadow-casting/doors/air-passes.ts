/* @layer bridge-wasm @kind data */
import { makeCrownAir, makeMistAir, makeRainAir } from '../../hd-weather/door-passes';
import { makeSnowAir } from '../../season-snow/snow-air';
import { makePetalAir } from '../../seasons/petal-glow';
import type { AirPass, MakePass } from './doors.type';

const AIR_PASSES: readonly MakePass<AirPass>[] = [makePetalAir, makeSnowAir, makeMistAir, makeCrownAir, makeRainAir];

export { AIR_PASSES };
