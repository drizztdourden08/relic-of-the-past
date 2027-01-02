/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';
import { isFlying } from './is-flying';

const isLandLoading = (core: CoreLightFrame): boolean => !isFlying() && isLoading(core);

export { isLandLoading };
