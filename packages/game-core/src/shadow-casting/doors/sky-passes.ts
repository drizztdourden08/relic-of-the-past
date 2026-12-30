/* @layer bridge-wasm @kind data */
import { makeCanopySky, makeCloudSky, makeStormSky } from '../../hd-weather/door-passes';
import type { SkyPass, MakePass } from './doors.type';

const SKY_PASSES: readonly MakePass<SkyPass>[] = [makeStormSky, makeCanopySky, makeCloudSky];

export { SKY_PASSES };
