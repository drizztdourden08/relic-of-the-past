/* @layer bridge-wasm @kind logic */
import { NO_FIRES } from '../real-fire.constants';
import type { FireSpot } from '../real-fire.type';
import { CAMP_AREA, CAMP_FIRES } from './standing-fires.constants';

const areaFires = (area: number): readonly FireSpot[] => (area === CAMP_AREA ? CAMP_FIRES : NO_FIRES);

export { areaFires };
