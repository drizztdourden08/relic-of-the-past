/* @layer bridge-wasm @kind logic */
import { BEHIND_BIT } from '../../shadow-casting/area-tiles/area-tiles.constants';

const isBehind = (ink: number): boolean => (ink & BEHIND_BIT) !== 0;

export { isBehind };
