/* @layer renderer-lib @kind logic */
import { LAND_END, LAND_START } from './world-page.constants';

const onLand = (at: number): number => Math.min(LAND_END, Math.max(LAND_START, at));

export { onLand };
