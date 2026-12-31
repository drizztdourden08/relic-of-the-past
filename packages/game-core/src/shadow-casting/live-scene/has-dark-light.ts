/* @layer bridge-wasm @kind logic */
import { lightSwitches } from '../../light-switches';
import type { CoreLightFrame } from '../core-frame';
import { DARK_WORLD_BIT } from './live-scene.constants';

const hasDarkLight = ({ area }: CoreLightFrame): boolean => lightSwitches.darkWorldColors && (area & DARK_WORLD_BIT) !== 0;

export { hasDarkLight };
