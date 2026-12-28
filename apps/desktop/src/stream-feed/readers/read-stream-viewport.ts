/* @layer renderer-lib @kind logic */
import { wasmGetViewportInfo } from '@rotp/game-core';
import type { StreamSlices } from '@rotp/stream-views';

const readStreamViewport = (): StreamSlices['viewport'] => ({ info: wasmGetViewportInfo() });

export { readStreamViewport };
