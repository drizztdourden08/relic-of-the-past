/* @layer bridge-wasm @kind logic */
import type { CoreLightFrame } from '../../shadow-casting/core-frame';
import { isLoading } from '../../shadow-casting/live-scene/is-loading';

const isWaterLoading = (core: CoreLightFrame): boolean => !core.room && isLoading(core);

export { isWaterLoading };
