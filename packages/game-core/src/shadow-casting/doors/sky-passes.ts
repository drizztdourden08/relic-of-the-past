/* @layer bridge-wasm @kind data */
import { makeStormSky } from '../../hd-weather/door-passes';
import type { SkyPass, MakePass } from './doors.type';

const SKY_PASSES: readonly MakePass<SkyPass>[] = [makeStormSky];

export { SKY_PASSES };
