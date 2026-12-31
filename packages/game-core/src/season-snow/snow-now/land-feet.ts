/* @layer bridge-wasm @kind logic */
import { LAND_FEET_GO } from './snow-now.constants';
import { snowNow } from './snow-now';

const landFeet = (time: number): number => Math.max(0, 1 - LAND_FEET_GO * (snowNow.at(time)?.amount ?? 0));

export { landFeet };
