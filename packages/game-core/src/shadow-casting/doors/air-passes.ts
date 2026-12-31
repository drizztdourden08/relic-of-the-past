/* @layer bridge-wasm @kind data */
import { makeMistAir, makeRainAir } from '../../hd-weather/door-passes';
import { makePetalAir } from '../../seasons/petal-glow';
import type { AirPass, MakePass } from './doors.type';

const AIR_PASSES: readonly MakePass<AirPass>[] = [makePetalAir, makeMistAir, makeRainAir];

export { AIR_PASSES };
